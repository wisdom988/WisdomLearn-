import type { ExtraSubjectTopic } from '../../types';

export const VISUAL_ARTS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-visual-arts-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 17,
    title: 'Traditional Nigerian Art Heritage',
    summary: 'Living Craft Guilds & Ethnic Arts: Yoruba Wood Carving (Olowe of Ise / Gelede / Epa), Igbo Mbari Mud Houses & Uli / Ikenga, Northern Leatherwork & Calabash, Bida Glass/Brass, and Masks.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Beyond ancient royal bronzes in museums sits living village craftsmanship still beating strongly across Nigeria! Carved palace posts, ceremonial Gelede masks, vibrant Igbo Mbari mud pantheons, dyed Sokoto leatherwork, Bida spiral glass bangles, and Calabash carvings show art woven directly into everyday governance, faith, and domestic pride.',
    definitions: [
      { term: 'Functional / Utilitarian Art', meaning: 'Traditional African perspective fusing aesthetic beauty directly into everyday tools and sacred objects—carved spoons, decorated gourds, chief stools, and door panels rather than isolated gallery frames.' },
      { term: 'Yoruba Wood Carving & Masks', meaning: 'Masterpieces of Olowe of Ise and Ekiti carvers: tall tiered EPA masks, joyful GELEDE headdresses honouring mothers, Egungun masks, and veranda palace pillars.' },
      { term: 'Ikenga & Mbari Houses (Igbo)', meaning: 'IKENGA: carved personal horned wooden shrine symbolizing honest right-handed achievement; MBARI: monumental painted mud-temple galleries raised communally by Owerri-Igbo artists.' },
      { term: 'Bida Brass & Glasswork (Nupe)', meaning: 'Famous Niger State guild turning melted glass bottles over open wood-fuel furnaces into swirling bracelets and hammering ornate chased brass trays & ewers.' },
      { term: 'Pyrography & Leatherwork', meaning: 'PYROGRAPHY: burning black ornamental designs onto dried gourds/calabashes with glowing hot iron knives (Oyo/Kano); LEATHERWORK: famous red "Moroccan" Kano/Sokoto tanned goat leather!' },
    ],
    formulas: [
      { label: 'Craft Guild & Location Map', expression: 'Bida (Brass & Glass Beads) | Kano/Sokoto (Tanned Leather) | Awka/Oyo (Wood Carving) | Oyo (Calabash Pyrography) | Abia (Akwete Loom)', notes: 'Each town specialized deeply in raw materials abundant around its ecology!' },
      { label: 'African Aesthetic Golden Triad', expression: 'Sacred Symbolism + Community Function + Rhythmic Stylized Proportion = Traditional Nigerian Craft!', notes: 'Enlarged sculpted heads symbolize destiny, wisdom, and composure ("Ori") rather than weak anatomy!' },
    ],
    sections: [
      {
        heading: 'Carved Timber, Terracotta & Mud Sacred Architecture',
        paragraphs: [
          'Legendary turn-of-century Yoruba master **Olowe of Ise** broke rigid wood blocks apart—carving tiered royal palace doors and bowl-bearers with swirling layered movement collected in world museums. Across Igboland, villagers pooled communal devotion for months sculpting open-sided **Mbari** mud shrines filled with colourful life-size clay figures celebrating Ala (Earth goddess), farmers, animals, and even colonial cyclists before letting rains melt them gently back to earth!',
        ],
      },
      {
        heading: 'Calabash, Bida Glass & Northern Leather Export',
        paragraphs: [
          'Long before European shipping, Kano and Sokoto leatherworkers dyed supple Sokoto red goat skins using crimson sorghum stalks—exported overland across the Sahara under the famous false trade label "Moroccan Leather"! Meanwhile, Oyo carvers gouge green-white-brown geometrical proverbs onto gourds, and Nupe artisans in Bida (Niger State) twist glowing furnace glass into rainbow beads and chase floral trays with tiny steel punches.',
        ],
      },
    ],
    typesList: [
      { name: 'Wood Masks & Shrine Carvings', description: 'Gelede, Epa, Ekpo (Ibibio), Ikenga, Owo/Ise palace doors.', example: 'Ikenga’s upward-curving ram horns signify determined personal industry.' },
      { name: 'Metal, Glass & Calabashes', description: 'Bida beaten brass, Kano silver/ironwork, Oyo carved & pyrographed gourds.', example: 'Calabash milk-bowls engraved cleanly across Fulani pastoral camps.' },
      { name: 'Fibre, Leather & Architecture', description: 'Akwete weave, raffia Ekpe costumes, Hausa sculpted mud tubali walls ("Zana/Dagi" reliefs).', example: 'Northern Emirates plastering crisp arabesque relief patterns over mud palace facades.' },
    ],
    characteristics: [
      'Traditional masks represent only ONE part of active moving music, dance, palm-frond costume, and midnight lighting—never lifeless dead museum pegs!',
      'Enlarged head proportions (roughly 1:3 or 1:4) honour spiritual intelligence and composure.',
      'Crafts normally transmit orally inside hereditary guild compounds (e.g., Benin Igun Street, Nupe glass compound).',
      'Local biodegradable materials (calabash, cotton, earth clay, camwood) blend gently back to soil.',
    ],
    advantages: [
      'Embeds timeless artistic appreciation across everyday bowls, doors, stools, and festivals.',
      'Sustains unique town tourism hubs (Bida brass, Oyo calabash, Sokoto leather).',
      'Inspires modern Nigerian product designers with genuine local visual signatures.',
    ],
    disadvantages: [
      'Cheap imported factory plastics replace carved gourds and earthen wares daily.',
      'Youth migration to cities breaks multi-year guild apprenticeship chains.',
      'Sacred masquerade carvings face illegal theft and illicit foreign antique markets.',
    ],
    table: {
      title: 'Regional Directory of Living Nigerian Traditional Crafts',
      headers: ['Craft Tradition', 'Key Centre / Culture', 'Material & Core Technique'],
      rows: [
        ['Palace Doors & Gelede Masks', 'Ise-Ekiti / Ketu / Awka (Yoruba & Igbo)', 'Hand-carved iroko/iro wood with adze & chisel'],
        ['Ikenga & Mbari Houses', 'Igboland / Owerri (SE)', 'Carved hardwood ram-horn shrines / painted earth clay galleries'],
        ['Pyrographed Calabashes', 'Oyo / Fulani / Kano', 'Scorched hot-blade & incised white patterns on cured gourds'],
        ['Glass Beads & Chased Brass', 'Bida (Nupe, Niger State)', 'Open-furnace molten glass twisting & hammered brass trays'],
        ['Dyed "Moroccan" Leatherwork', 'Sokoto / Kano / Zaria', 'Vegetable-tanned goat skin dyed red/yellow for poufs & bags'],
      ],
    },
    diagram: {
      title: 'Contextualizing a Nigerian Mask Beyond Glass Cases',
      ascii:
        ' [Carved Wood Face] + [Raffia/Velvet Costume] + [Dundun/Ogene Drums] + [Dance Rhythm]\n' +
        '                                      ||\n' +
        '                   [LIVING COMMUNITY MASQUERADE SPECTACLE!]',
      description: 'Traditional masks were built to move, breathe, and converse alongside live drums—never just hang cold on gallery hooks.',
    },
    workedExamples: [
      {
        problem: 'An ignorant art critic claims ancient Yoruba carvings "fail anatomy because their heads look twice too large!" Defend traditional Nigerian sculptural proportion accurately in 3 points.',
        steps: [
          '1. Traditional Nigerian sculptors were NEVER trying and failing to copy Western camera snapshots—ancient Ife proves Africans mastered exact realism whenever desired!',
          '2. Deliberate enlargement of the Head (1:3 or 1:4 ratio) represents "African Conceptual Proportion": elevating spiritual wisdom, destiny ("Ori"), and noble calm leadership!',
          '3. Stylized upright shoulders symbolize composure ("coolness" / itutu) admired deeply across Nigerian cultures.',
        ],
        answer: 'Intentional conceptual proportion honouring intellect and inner destiny ("Ori")—not anatomical ignorance.',
      },
      {
        problem: 'Why was famous Nigerian vegetable-tanned crimson leather from Sokoto and Kano historically misnamed "Moroccan Leather" in Europe?',
        steps: [
          '1. Artisans in Kano and Sokoto actually tanned, dyed (with sorghum leaf crimson!), and stitched the fine supple goat hides across Northern Nigeria.',
          '2. Trans-Saharan camel caravans exported bales north to Mediterranean Moroccan ports—where European merchants mistakenly named the cargo after the port of transit rather than its Nigerian source!',
        ],
        answer: 'Tanned in Sokoto/Kano and transported north by Saharan caravans through Moroccan ports to Europe.',
      },
    ],
    keyPoints: [
      'Traditional Nigerian art marries deep spiritual/social function seamlessly with refined daily beauty.',
      'Yoruba carving (Olowe of Ise, Gelede, Epa) and Igbo carving (Ikenga, Awka doors, Owerri Mbari mud shrines) show monumental wood/clay mastery.',
      'Bida (Niger State) excels in molten recycled glass beads and chased brassware.',
      'Sokoto and Kano perfected famous red "Moroccan" vegetable-tanned goat leather exported across the Sahara.',
      'Enlarged head proportions across carvings symbolize honour for wisdom and destiny rather than lack of skill.',
    ],
    topicSummary:
      'Nigeria’s living traditional crafts unite everyday utility with conceptual symbolism across Yoruba/Igbo carved doors, Gelede & Ikenga shrines, communal Mbari clay monuments, Oyo calabashes, Bida glass & brass, and renowned northern tanned leather.',
    practiceQuestions: [
      { question: 'Name the famous early 20th-century Yoruba master woodcarver renowned for tiered royal palace veranda posts and bowl-bearers.', answer: 'Olowe of Ise (Ekiti).', explanation: 'Celebrated worldwide for bold multi-figure wood engineering.' },
      { question: 'What is an "Ikenga" in traditional Igbo visual culture?', answer: 'A carved wooden shrine figure featuring bold upward ram horns symbolizing personal strength, integrity, and honest right-handed achievement.', explanation: 'Found across southern/eastern Igbo homes.' },
      { question: 'Which Niger State town is famous for guild-made open-furnace glass beads and hammered brass trays?', answer: 'Bida (Nupe craftsmen).', explanation: 'Thriving tourist craft centre in central Nigeria.' },
      { question: 'Explain the traditional technique called "Calabash Pyrography".', answer: 'Using glowing heated metal blades/knives to scorch crisp dark brown-black geometric motifs permanently onto smooth dried gourds.', explanation: 'Seen across Oyo and Kano craft markets.' },
      { question: 'Why was finely tanned Kano/Sokoto red leather nicknamed "Moroccan Leather" in medieval Europe?', answer: 'It was shipped across trans-Saharan trade routes reaching European buyers through Moroccan ports.', explanation: 'Its authentic production origin lay in Northern Nigeria.' },
      { question: 'Why is viewing a traditional mask alone on a bare white museum wall an incomplete experience?', answer: 'Masks belong dynamically with vibrant woven costumes, live Agogo/drum timelines, chorus songs, and ceremonial choreography.', explanation: 'Museum labels help reconstruct living context.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 18,
    title: 'Mixed Media, Collage & Mosaic',
    summary: 'Paper & Fabric Collage vs Found-Object Assemblage, Classical Tile/Seed/Bead Mosaic Craft (Grouting & Tesserae), Mixed-Media Layering Order, and Nigerian Scrap-Recycling Masters.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why stick rigidly to one box of pastels when torn ankara scraps, sand, glossy magazine strips, crushed eggshells, maize grains, shimmering bottle caps, and acrylic ink can converse together on ONE dynamic surface? Collage, Mosaic, and Mixed Media unlock boundless texture and sustainable eco-creativity!',
    definitions: [
      { term: 'Collage', meaning: '2D visual art (French *coller* = "to glue") layering cut/torn paper, fabric, photos, newspaper clippings, and flat scraps onto heavy board cleanly.' },
      { term: 'Mosaic & Tesserae', meaning: 'Surface art arranging tiny hard square/polygonal TESSERAE pieces (ceramic tiles, stained glass, pebbles, dyed seeds, cowries, beads) set smoothly inside cement/grout gaps!' },
      { term: 'Mixed Media', meaning: 'Combining TWO OR MORE contrasting visual materials intentionally on one surface—e.g., charcoal + watercolour + gold leaf + glued newspaper typography!' },
      { term: 'Photomontage vs Decoupage', meaning: 'PHOTOMONTAGE splices cut photographs into surreal new scenes; DECOUPAGE seals thin paper cutouts cleanly under clear gloss varnish coats over furniture/boxes.' },
      { term: 'Grout & Adhesive Strength', meaning: 'GROUT fills narrow uniform channels ("interstices") locking mosaic tiles securely onto walls; rigid plywood/MDF supports prevent heavy glue panels from warping!' },
    ],
    formulas: [
      { label: 'Core Difference: Collage vs Mosaic vs Assemblage', expression: 'COLLAGE (Flat Overlapped Paper/Cloth!) | MOSAIC (Hard Tiles Side-by-Side WITH Grout Gaps!) | ASSEMBLAGE (Deep 3D Projected Objects!)', notes: 'Mosaic tesserae rarely overlap flatly—they nest cleanly edge-to-edge with uniform grout lines ("Andamento" flow)!' },
      { label: 'Archival Adhesive Selection Rule', expression: 'Paper/Cloth -> PVA White Glue | Heavy Glass/Ceramic Tiles -> Tile Cement/Epoxy | Wet Acrylic Gel -> Mixed Media!', notes: 'School flour paste dries yellow and invites silverfish insects—use archival acid-free PVA!' },
    ],
    sections: [
      {
        heading: 'Designing Crisp Collages & Mixed-Media Layers',
        paragraphs: [
          'Great collage never looks like careless wastebasket confetti! Torn paper edges reveal warm deckled white fibres (perfect for misty hillsides and waterfalls!), while razor-clean scissor cuts snap sharp rooftop silhouettes! Sort magazine swatches carefully by LIGHT, MID, and DARK tonal values like a mosaic palette—then build unified background sky/shadows first before placing tight crisp foreground paper figures on top and sealing gently with matte PVA/acrylic medium.',
        ],
      },
      {
        heading: 'Building Durable Tile, Bead & Seed Mosaics',
        paragraphs: [
          'Notice mosaic rhythm (**Andamento**): instead of lining boring vertical bricks across curved faces, curve rows of small broken ceramic **tesserae** cleanly around eyes, pottery mouths, and river waves so grout tracks mimic flowing water! Leave clean 2–3 mm spacing between stones, scrub excess wet cement grout softly off glazed tile faces with a damp sponge before hardening, and for Nigerian school **seed/bead mosaics** (beans, maize, palm kernels, bottle caps), toast seeds dry beforehand and spray clear protective lacquer against weevils!',
        ],
      },
    ],
    typesList: [
      { name: 'Paper & Textile Collage', description: 'Torn magazines, dyed tissue, leftover Ankara/Adire fabric strips.', example: 'Vibrant market crowd portrait built completely from patterned ankara cutouts!' },
      { name: 'Hard & Natural Mosaics', description: 'Broken ceramic/glass wall murals (with grout) vs Yoruba bead/seed mosaics.', example: 'School courtyard wall mural glittering with safely tumbled smashed tiles.' },
      { name: 'Eco-Recycling Assemblage', description: 'El Anatsui bottle caps, crushed pure-water sachets, driftwood, e-waste keyboards.', example: 'Turning Lagos plastic pollution into dazzling relief wall tapestries!' },
    ],
    characteristics: [
      'Collage overlaps freely; true Mosaic keeps non-overlapping tesserae nested inside neat grout lines.',
      'Heavy stones, ceramic shards, or metal caps MUST mount onto rigid thick plywood/MDF/cement board—thin drawing paper curls and snaps instantly!',
      'Using **Andamento** curved tile paths adds organic fluid movement to stiff ceramic chips.',
      'Safety first: wrap ceramic tiles inside thick cloth sacks and wear safety goggles BEFORE cracking shards with a hammer!',
    ],
    advantages: [
      'Low-cost creative goldmine reusing leftover fabric scraps, magazines, broken plates, and bottle caps.',
      'Teaches bold colour-value block thinking directly without getting bogged down in tiny brushwork.',
      'Ceramic outdoor mosaics stay weather-proof and sun-fade-free for centuries!',
    ],
    disadvantages: [
      'Mounting heavy pebbles/tiles with weak paper glue onto floppy cardboard causes peeling disasters days later.',
      'Uncovered jagged glass/ceramic edges lacerate careless fingers unless neatly grouted flush.',
      'Untreated organic beans or pasta attract mould and weevils quickly in humid rainy months.',
    ],
    table: {
      title: 'Collage vs Mosaic vs Mixed Media vs Assemblage',
      headers: ['Art Form', 'Typical Materials', 'Surface Depth & Gap Rule', 'Recommended Base & Glue'],
      rows: [
        ['Collage', 'Paper, newsprint, Ankara/cloth strips', 'Flat 2D overlapping layers', 'Thick cardboard + PVA / acrylic matte gel'],
        ['Mosaic', 'Tile shards, glass, pebbles, beads, seeds', 'Side-by-side Tesserae separated by narrow grout channels', 'Plywood/wall mesh + tile adhesive/epoxy/grout'],
        ['Mixed Media', 'Ink + watercolour + sand + torn tissue', 'Layered textures combining ≥2 media cleanly', '300 gsm cotton board / primed canvas'],
        ['Assemblage', '3D wood blocks, gears, tins, shoes', 'High 3D sculptural relief', 'Heavy hardwood board + screws/epoxy/welds'],
      ],
    },
    diagram: {
      title: 'Mosaic Tile Placement ("Andamento Flow") vs Bad Grid',
      ascii:
        ' CLUMSY GRID:  [ ][ ][ ][ ]  (Stiff boring bathroom wall rows ignore curves!)\n' +
        '                [ ][ ][ ][ ]\n' +
        '\n' +
        ' ANDAMENTO:       (O)  / / / (Tiles flow smoothly AROUND curved eyes & circles!)\n' +
        '                \\ \\ \\  ---   (Consistent 2–3 mm clean grout channels!)',
      description: 'Tracing curved outlines cleanly with a halo row of tesserae anchors focal eyes unmistakably.',
    },
    workedExamples: [
      {
        problem: 'A JSS/SSS team builds a school mosaic using smashed glossy ceramic plates glued tightly edge-to-edge (ZERO gaps!) onto thin 180 gsm poster paper using cooked cassava flour starch. After 1 week, shards fall off everywhere and roaches attack the panel! Fix ALL THREE mistakes.',
        steps: [
          '1. Weak Paper Support -> Mount heavy tiles strictly onto sturdy waterproof Plywood/Cement Backer Board (or thick primed MDF)!',
          '2. Organic Starch Paste -> Attracts silverfish/roaches and dissolves in humidity; replace with commercial Tile Adhesive / PVA/Epoxy + mineral Grout!',
          '3. Zero Spacing Gaps -> Always leave clean 2–3 mm uniform channels between tesserae so cement Grout squeezes down inside to anchor every tile cleanly!',
        ],
        answer: 'Switch to sturdy Plywood/MDF base, commercial tile adhesive + grout, and 2–3 mm tile gaps.',
      },
      {
        problem: 'How can a seed/grain mosaic using corn, cowpeas, and watermelon seeds last cleanly on gallery walls in humid Lagos for years without moulding or weevil attacks?',
        steps: [
          '1. Oven-dry/sun-toast natural seeds gently to remove internal moisture and kill unseen weevil eggs.',
          '2. Glue onto sealed primed wooden board with waterproof PVA/white wood glue, then seal BOTH front and edges evenly under two coats of clear polyurethane gloss/matte varnish!',
        ],
        answer: 'Heat-dry/toast seeds to eradicate moisture/weevils, glue with waterproof PVA, and seal completely under varnish.',
      },
    ],
    keyPoints: [
      'Collage layers flat papers/cloth; Mosaic fits hard Tesserae side-by-side in grout; Assemblage fuses 3D found objects.',
      'Mixed Media intentionally harmonizes two or more distinct artistic materials across one cohesive surface.',
      'Heavy tiles require rigid thick plywood/cement support, cloth-wrapped hammer goggles safety, and uniform 2–3 mm grout spaces.',
      'Align mosaic tesserae along curving "Andamento" flow lines around subjects rather than rigid grid squares.',
      'Toast and varnish natural seed mosaics so tropical humidity and insects never spoil finished panels.',
    ],
    topicSummary:
      'Collage, Mosaic, Mixed Media, and Assemblage celebrate creative cross-material fusion and sustainable Nigerian recycling—relying on smart tonal sorting, archival PVA/epoxy bonding onto rigid supports, flowing Andamento tesserae spacing, and pest-proof varnishing.',
    practiceQuestions: [
      { question: 'Define "Tesserae" and "Grout" in Mosaic art.', answer: 'Tesserae are the small individual square/shaped hard pieces (tile, glass, stone, bead); Grout is the mortar paste filling spaces between pieces to lock them smoothly in place.', explanation: 'Fundamental mosaic vocabulary.' },
      { question: 'Distinguish concisely between Collage and Mosaic.', answer: 'Collage overlaps flat flexible papers/fabrics freely onto paper/board, whereas Mosaic places hard uniform tesserae edge-to-edge separated by filled grout channels.', explanation: 'Overlapping vs side-by-side grouting.' },
      { question: 'What is "Photomontage"?', answer: 'Creating composite images by cutting, overlapping, and pasting multiple photographic fragments into one striking new composition.', explanation: 'Famous in Dada protest posters and modern magazine spreads.' },
      { question: 'Give two safety precautions when smashing ceramic plates for school mosaic projects.', answer: 'Wear shatterproof safety goggles and wrap plates inside thick old cloth/canvas sacks before tapping with a hammer to contain flying sharp shards.', explanation: 'Zero bare-hand eye-level shattering!' },
      { question: 'How does "Andamento" transform a mediocre tile mural into professional mosaic art?', answer: 'Flowing tesserae lines follow curved object contours and rhythmic waves rather than fighting shapes with flat bathroom rows.', explanation: 'Directs viewer eyes effortlessly.' },
      { question: 'Name an internationally famous contemporary artist born/based in Ghana/Nigeria renowned for monumental mixed-media bottle-cap tapestries.', answer: 'Prof. El Anatsui (long-time UNN Nsukka sculpture pioneer!).', explanation: 'Elevated copper wire & liquor bottle tops into global museum treasures.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 19,
    title: 'Photography & Framing for Artists',
    summary: 'Exposure Triangle (Aperture, Shutter Speed, ISO), Framing Rules (Rule of Thirds, Leading Lines), Photographing Flat Artwork Without Glare, Matting & Picture Framing Mechanics.',
    readMinutes: 15,
    notes: [],
    introduction:
      'A brilliant acrylic canvas or carved wood mask can look dim, crooked, or ruined by flash-glare if photographed poorly on a smartphone—or crushed flat in cheap frames without clean breathing mat borders! Today’s artist relies on Photography BOTH as a fine art medium and as their digital storefront, paired seamlessly with archival Matting and Framing.',
    definitions: [
      { term: 'Exposure Triangle', meaning: 'Three camera settings balancing photograph brightness cleanly: APERTURE (f-stop lens opening controlling Depth of Field), SHUTTER SPEED (freezing fast dancers vs blurred water!), and ISO (sensor light sensitivity/grain).' },
      { term: 'Aperture & Depth of Field (f/1.8 vs f/16)', meaning: 'Wide aperture (SMALL f-number like f/1.8!) blurs dreamy portraits cleanly behind sharp eyes; narrow aperture (LARGE f-number like f/16!) keeps foreground flowers AND distant mountains razor-sharp!' },
      { term: 'Two-Light 45° Artwork Copy Setup', meaning: 'Positioning twin soft lights at 45° on LEFT and RIGHT pointing across a flat painting while camera sits centered dead-perpendicular—completely eliminating shiny flash glare!' },
      { term: 'Window Mat / Mount Board', meaning: 'Stiff acid-free bevel-cut cardboard window framing prints/watercolours inside picture frames—creating visual breathing space AND keeping glass safely OFF delicate paper!' },
      { term: 'Keystoning Distortion', meaning: 'Trapezoidal skewed edges caused when photographing rectangular canvases at tilted angles instead of aligning lens flat parallel to centre.' },
    ],
    formulas: [
      { label: 'Exposure Triangle Trade-Offs', expression: 'Aperture (Blur Background f/2 vs Sharp All f/16) | Shutter Speed (1/1000s Freeze vs 1/4s Motion Blur) | ISO (100 Clean vs 3200 Grainy)', notes: 'Increasing light on ONE edge requires tightening another unless natural sunshine drops!' },
      { label: 'Classic Print Matting Proportion ("Bottom Weighted!")', expression: 'Equal Side + Top Margins (e.g., 6 cm L/R/Top) + Slightly Wider Bottom Margin (7 cm!) = Visually Balanced Art Print!', notes: 'Equal margins all around strangely make prints look like they are sinking downward!' },
    ],
    sections: [
      {
        heading: 'Composing & Controlling Camera Light',
        paragraphs: [
          'Whether holding a pro DSLR or mobile smartphone, great art photography obeys disciplined composition: **Rule of Thirds** offsets focal subjects cleanly; **Leading Lines** (bridges, footpaths, stair rails) pull viewer eyes straight toward the subject; **Natural Framing** peeks nicely through arched mud doorways or overhanging palm fronds; and shooting during soft **Golden Hour** (first hour after sunrise / before sunset) bathes Nigerian skin tones and terracotta statues in gentle warm side-light instead of harsh noon overhead raccoon eye-shadows!',
        ],
      },
      {
        heading: 'Documenting Artworks & Archival Picture Framing',
        paragraphs: [
          'NEVER photograph a glossy oil painting straight-on with built-in phone flash—the mirror reflection blasts an ugly white blind spot right across faces! Hang art vertically outdoors in bright OPEN SHADE (never direct dappled tree leaves!) OR under twin **45° side lamps**, keep lens dead level centre to kill Keystoning, and snap in natural focus.',
          'When framing works on paper (watercolours, etchings, charcoal), NEVER jam paper directly flat against window glass! Humid Lagos moisture condenses inside glass and glues pastel or charcoal dust onto the glass forever. Always insert a bevel-cut **Acid-Free Mat Board** creating an air pocket, hinge artwork ONLY along its top edge with archival tape (letting paper breathe without buckling), and hang stretched canvases neatly via **D-rings and braided wire**!',
        ],
      },
    ],
    typesList: [
      { name: 'Documentary / Fine Art Photography', description: 'Portrait, Street, Wildlife, Architectural, Studio Product shots.', example: 'Capturing Lagos street energy cleanly at 1/500s fast shutter speed.' },
      { name: 'Portfolio Artwork Documentation', description: 'Perpendicular lens alignment, glare-free 45° diffuse lighting, neutral background colour card.', example: 'Shooting crisp square high-res images for gallery submissions & Instagram sales.' },
      { name: 'Gallery Framing & Matting', description: 'Stretched canvas floaters vs glass + acid-free bevel-cut mats for works on paper.', example: 'Using non-acidic cotton mat boards prevents ugly brown foxing stains over years.' },
    ],
    characteristics: [
      'Lower f-stop numbers (f/1.8, f/2.8) equal WIDER lens holes and creamier blurred backgrounds!',
      'Shutter speeds ≥ 1/500 s freeze leaps and water droplets; slow 1/2 s blurs waterfalls silky smooth (use Tripod!).',
      '45° bilateral lights (or bright open shade) eliminate glossy flash hotspot reflections on acrylic/oils.',
      'Mat board separates delicate paper artworks safely from glass condensation.',
    ],
    advantages: [
      'Clean portfolio photos multiply gallery jury acceptances and online print sales immediately.',
      'Acid-free archival mats preserve watercolours bright without brown acid-burn decay for 100+ years.',
      'Weighted slightly wider bottom margins give framed pieces unmistakable gallery polish.',
    ],
    disadvantages: [
      'Pushing camera ISO sky-high indoors creates ugly sandy digital noise across shadows.',
      'Cheap acidic cardboard backings turn white cotton watercolour paper yellow-brown along mat edges within 2 years ("acid burn").',
      'Forgetting D-ring wire support causes frames to tilt crooked or crash off concrete nails.',
    ],
    table: {
      title: 'Exposure Triangle Control Reference',
      headers: ['Setting', 'Low Setting Example', 'High Setting Example', 'Side Effect to Watch'],
      rows: [
        ['Aperture', 'f/1.8 (Wide open!)', 'f/16 (Tiny pinhole)', 'Low f = blurry background; High f = sharp front-to-back'],
        ['Shutter Speed', '1/2 s (Slow drag)', '1/1000 s (Instant freeze)', 'Slow shutter blurs moving hands unless on tripod'],
        ['ISO', 'ISO 100 (Ultra clean)', 'ISO 6400 (Super bright)', 'High ISO injects grainy speckling across dark areas'],
      ],
    },
    diagram: {
      title: 'Glare-Free 45° Artwork Copy Setup (Top View)',
      ascii:
        '  [Lamp 1] (45 deg)                   [Lamp 2] (45 deg)\n' +
        '         \\                             /\n' +
        '          \\----> [ FLAT PAINTING ] <--/\n' +
        '                        ^\n' +
        '                        | (90 deg Straight Level! Zero Flash!)\n' +
        '                    [CAMERA]',
      description: 'Light bounces cleanly off to the opposite 45° corner away from the central lens—zero mirror hotspot glare!',
    },
    workedExamples: [
      {
        problem: 'An artist photographs her new varnished oil painting on her studio floor under a bright overhead bulb using smartphone flash. Her photo comes back looking trapezoidal (wider at bottom edge than top!) with a blinding white spotlight smear right over the sky! Diagnose and fix BOTH faults.',
        steps: [
          '1. Trapezoid shape = Keystoning from tilting the phone down obliquely at the floor! Fix: Hang painting flat vertically on wall (or hold phone 100% parallel centered on both horizontal & vertical axes)!',
          '2. Blinding white glare = Overhead bulb + on-camera flash! Fix: Switch OFF flash, hang in bright open outdoor shade OR twin 45° side lamps!',
        ],
        answer: 'Mount painting vertically parallel to lens (no Keystoning), turn flash OFF, and light via open shade or 45° side lamps.',
      },
      {
        problem: 'A framing apprentice seals a pastel chalk portrait pressed tightly directly against plain frame glass using brown masking tape taped rigidly across all four sides. Predict two ways the portrait gets ruined within 6 months.',
        steps: [
          '1. No Mat Spacer -> Soft pastel chalk dust smears permanently onto the glass surface via condensation humidity!',
          '2. Acidic tape all 4 edges -> Masking tape glue stains paper yellow-brown AND glued tight on all sides causes rippling cockling buckles as air humidity fluctuates! (Fix: Hinged top-edge archival tape + acid-free bevel mat!)',
        ],
        answer: 'Pastel smudges onto touching glass and masking-tape acid stains/buckles paper; use top-hinged archival mounting + bevelled acid-free mat.',
      },
    ],
    keyPoints: [
      'Exposure balances Aperture (depth of field: small f = blurry background), Shutter Speed (motion freeze), and ISO (light sensitivity vs noise).',
      'Shoot outdoor art portraits during Golden Hour or bright open shade rather than harsh noon sun.',
      'Photograph paintings squarely perpendicular without built-in flash under even open shade or twin 45° lights.',
      'Framing prints requires an acid-free Mat Board creating breathing gap between paper and glass.',
      'Slightly wider bottom mat margins ("Optical Centering") prevent framed pictures from appearing to sink downward.',
    ],
    topicSummary:
      'Photography serves artists both creatively through the Exposure Triangle and Rule-of-Thirds framing, and practically through glare-free 45° portfolio documentation paired with archival acid-free Matting and Gallery Framing.',
    practiceQuestions: [
      { question: 'Name the three adjustable camera elements of the "Exposure Triangle".', answer: 'Aperture (f-stop), Shutter Speed, and ISO.', explanation: 'Together they govern exposure brightness and artistic blur/grain.' },
      { question: 'To blur a cluttered market crowd behind a crisp smiling portrait, should you pick f/2.0 or f/16? Why?', answer: 'f/2.0 — a lower f-number opens the lens Aperture wider, shrinking Depth of Field so backgrounds melt softly out of focus.', explanation: 'f/16 keeps distant items sharp.' },
      { question: 'Describe the safest way to light a glossy oil or acrylic painting cleanly for portfolio photography.', answer: 'Turn camera flash OFF and light evenly either outdoors in bright open shade or indoors using two matched lamps angled at 45° from both sides while camera aligns perpendicular.', explanation: 'Bounces specular glare harmlessly past the lens.' },
      { question: 'What is "Keystoning" when photographing rectangular posters or paintings?', answer: 'Distorting straight rectangular edges into skewed trapezoids caused by tilting the camera off-angle instead of parallel.', explanation: 'Keep lens level at artwork center height.' },
      { question: 'Give two vital jobs performed by an Acid-Free Window Mat inside a framed watercolour.', answer: '1. Physically separates delicate paper paint away from glass condensation; 2. Creates calming negative-space borders without browning paper edges over time.', explanation: 'Essential gallery conservation standard.' },
      { question: 'What does "Golden Hour" refer to in outdoor photography?', answer: 'The first hour after sunrise and last hour before sunset when low warm sunlight softens harsh facial shadows beautifully.', explanation: 'Favoured universally by portrait and landscape photographers.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 20,
    title: 'Art Criticism & Visual Analysis',
    summary: 'Feldman’s 4-Step Critical Method (Describe -> Analyze -> Interpret -> Judge), Aesthetic Theories (Imitationalism, Formalism, Emotionalism), Writing Exhibition Reviews, and Constructive Studio Critiques.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Walking through an art gallery saying only "Hmm, I like this one, that weird painting is ugly!" misses 90% of what makes art thrilling! Art Criticism is NOT slamming artists rudely—it is a disciplined four-step detective inquiry invented by Edmund Feldman helping viewers observe objectively, decode hidden symbols, and evaluate skill fairly.',
    definitions: [
      { term: 'Art Criticism (Edmund Feldman Method)', meaning: 'Structured 4-stage visual inquiry moving carefully from objective facts to reasoned judgement: 1. DESCRIBE -> 2. ANALYZE -> 3. INTERPRET -> 4. JUDGE!' },
      { term: 'Description (Step 1)', meaning: 'Purely literal, non-judgemental inventory of EVERYTHING visible—title, artist, medium, dimensions, people, trees, colours, shapes ("No opinions yet!").' },
      { term: 'Analysis (Step 2)', meaning: 'Examining HOW Art Elements & Design Principles actually organize that composition—where contrast leads your eyes, symmetry/asymmetry, light direction, texture rhythm!' },
      { term: 'Interpretation (Step 3)', meaning: 'Asking WHY—decoding underlying emotions, cultural proverbs, social critique, or symbolic stories backed directly by visual clues observed in Steps 1–2!' },
      { term: 'Judgement / Evaluation (Step 4)', meaning: 'Informed verdict weighing craft, originality, and purpose through three Aesthetic lenses: Imitationalism (lifelike accuracy), Formalism (design mastery), or Emotionalism (mood power)!' },
    ],
    formulas: [
      { label: 'Feldman’s Non-Negotiable 4-Step Ladder', expression: '1. DESCRIBE (What is there?) ─▶ 2. ANALYZE (How is it arranged?) ─▶ 3. INTERPRET (What does it mean?) ─▶ 4. JUDGE (Is it successful—and why?)', notes: 'Wait: NEVER jump straight to Step 4 ("I hate/love it!") before looking patiently through Steps 1, 2, and 3!' },
      { label: 'Classroom "Glow & Grow" Critique Rule', expression: 'Specific Visual Praise (Glow!) + Actionable Technical Suggestion (Grow!) = Supportive Studio Growth!', notes: 'Critique the ARTWORK choices specifically ("darken the shadow under the jug")—NEVER attack the artist personally!' },
    ],
    sections: [
      {
        heading: 'Walking Through Feldman’s 4 Steps on a Real Painting',
        paragraphs: [
          'Imagine inspecting Ben Enwonwu’s iconic *Tutu*: Step 1 DESCRIBE: oil on canvas vertical portrait showing a graceful standing Yoruba princess wearing draped royal indigo scarf and coral beads against calm warm cream/gold aura. Step 2 ANALYZE: graceful upright vertical S-curve balance, strong complementary indigo-blue contrast against warm ochre skin, serene focal symmetry on her composed eyes.',
          'Step 3 INTERPRET: serene unbroken gaze symbolizes royal dignity surviving post-civil-war healing ("Nigerian reconciliation beauty!"). Step 4 JUDGE: triumphs brilliantly across Formalist poise AND Emotional stillness—justifying global acclaim!',
        ],
      },
      {
        heading: 'Three Aesthetic Theories & Respectful Studio Critiques',
        paragraphs: [
          'Evaluating abstract Picasso or folk pottery purely on "Does it look like a photograph?" commits an unfair mistake! Judges test THREE distinct lenses: **Imitationalism** (judges realistic mirror likeness—great for Aina Onabolu portraits!), **Formalism** (judges pure structural rhythm, colour & balance—ideal for Piet Mondrian or El Anatsui weaves!), and **Emotionalism** (judges raw stirring feeling/social message—ideal for protest murals!). Match your critical yardstick fairly to the artist’s genuine goal!',
        ],
      },
    ],
    typesList: [
      { name: 'Steps 1 & 2: Objective Observation', description: 'Inventorying medium/subjects (Describe) + checking Elements/Principles structure (Analyze).', example: 'Noting high black-white woodcut contrast pulling eyes straight to clenched hands.' },
      { name: 'Steps 3 & 4: Meaning & Aesthetic Verdict', description: 'Evidence-backed symbolic storytelling (Interpret) + reasoned Judgement.', example: 'Supporting a harsh mood reading by pointing directly to jagged red lines and downcast posture.' },
      { name: 'Three Aesthetic Lenses', description: 'Imitationalism (Realism), Formalism (Design Elements), Emotionalism (Expression/Message).', example: 'An abstract tapestry succeeds magnificently under Formalism even with zero recognizable faces!' },
    ],
    characteristics: [
      'Step 1 (Describe) stays strictly neutral—no adjectives like "ugly", "amazing", or guessing meanings yet!',
      'Every Interpretation in Step 3 MUST point straight back to observable clues spotted in Steps 1–2.',
      'Constructive critiques evaluate concrete composition, tone, or craft rather than mocking classmates.',
      'Asking "What aesthetic theory applies here?" prevents judging abstract art unfairly by photographic standards.',
    ],
    advantages: [
      'Transforms quick knee-jerk dismissal into deep visual curiosity and museum appreciation.',
      'Teaches articulate essay writing directly answering WAEC Art Appreciation questions cleanly.',
      'Peer studio critiques accelerate every student’s compositional polish twice as fast.',
    ],
    disadvantages: [
      'Skipping Steps 1–2 produces shallow personal opinions lacking artistic evidence.',
      'Overly harsh destructive criticism crushes timid young artists out of studio classes.',
      'Forgetting cultural history behind sacred shrines leads Western-trained critics to misinterpret African motifs.',
    ],
    table: {
      title: 'Feldman’s 4-Step Method & Key Guiding Questions',
      headers: ['Step', 'Core Action', 'Question to Ask Yourself', 'Forbidden Mistake Here'],
      rows: [
        ['1. Describe', 'Literal inventory', '"What exact objects, colours, medium & size appear?"', 'Saying "looks sad" or "badly drawn" prematurely!'],
        ['2. Analyze', 'Elements & Principles', '"How do contrast, balance & focal lines guide my eye?"', 'Retelling story instead of structural design!'],
        ['3. Interpret', 'Meaning & Symbols', '"What mood, story or cultural truth do clues express?"', 'Wild claims unbacked by visible artwork details'],
        ['4. Judge', 'Reasoned evaluation', '"Did this succeed under Imitational/Formal/Emotional criteria?"', 'Empty "I like it" without grounded evidence'],
      ],
    },
    diagram: {
      title: 'Feldman’s Critical Detective Pyramid',
      ascii:
        '           /   4. JUDGE    \\      <-- Final Verdict (Supported by 1–3!)\n' +
        '          /   3. INTERPRET  \\     <-- Mood, Metaphor & Culture\n' +
        '         /    2. ANALYZE     \\    <-- Balance, Contrast, Rhythm\n' +
        '        /____ 1. DESCRIBE ____\\   <-- Solid Visible Facts First!',
      description: 'Never leap straight to Step 4—build judgements calmly atop factual visual evidence.',
    },
    workedExamples: [
      {
        problem: 'Sort these four student remarks written about a charcoal drawing of a flood-soaked Lagos street cleanly into Feldman’s 4 steps: (A) "Diagonal rushing roof beams slant viewers’ eyes dramatically toward the helpless mother"; (B) "Two figures crouch atop a corrugated roof holding a lantern beside floating plastic crates in charcoal on tan paper"; (C) "Though loose in anatomy, the haunting chiaroscuro conveys terrifying vulnerability powerfully under Emotionalism"; (D) "The glowing tiny lantern amidst crushing shadows symbolizes fragile endurance in crisis."',
        steps: [
          '(B) Pure visible objects & medium inventory -> Step 1: DESCRIPTION.',
          '(A) Diagonal lines + directional visual pull -> Step 2: ANALYSIS.',
          '(D) Symbolic interpretation of lantern vs dark shadows -> Step 3: INTERPRETATION.',
          '(C) Reasoned evaluation under Emotionalism -> Step 4: JUDGEMENT.',
        ],
        answer: '(B) Describe -> (A) Analyze -> (D) Interpret -> (C) Judge.',
      },
      {
        problem: 'Why is judging El Anatsui’s non-figurative shimmering golden bottle-cap wall sculpture "bad art because it doesn’t look like a real human face" an error of Aesthetic Theory?',
        steps: [
          '1. Judging non-representational art purely by **Imitationalism** (photographic realism) applies the wrong criterion!',
          '2. El Anatsui’s tapestries operate brilliantly through **Formalism** (dazzling visual rhythm, metallic drape folds, gold-colour harmony) AND **Contextual/Emotional Symbolism** (colonial trade & recycling history)!',
        ],
        answer: 'It misapplies Imitationalism instead of evaluating Formalist design mastery and material symbolism.',
      },
    ],
    keyPoints: [
      'Feldman’s 4-Step Method strictly follows: Describe -> Analyze -> Interpret -> Judge.',
      'Description stays purely factual; Analysis examines Elements & Principles; Interpretation decodes backed meaning; Judgement evaluates thoughtfully.',
      'Three core Aesthetic yardsticks are Imitationalism (realism), Formalism (design mastery), and Emotionalism (expression/mood).',
      'Always critique specific technical artwork choices constructively—never attack the artist personally.',
      'Cultural context deepens interpretation when reviewing traditional Nigerian sculptures or crafts.',
    ],
    topicSummary:
      'Disciplined Visual Analysis uses Edmund Feldman’s 4-Step Method (Describe, Analyze, Interpret, Judge) paired with balanced Imitationalist, Formalist, and Emotionalist lenses to elevate art appreciation and supportive studio critiques.',
    practiceQuestions: [
      { question: 'List Edmund Feldman’s four steps of Art Criticism in strict chronological order.', answer: '1. Description, 2. Analysis, 3. Interpretation, 4. Judgement (Evaluation).', explanation: 'Moves patiently from objective eyes to reasoned judgement.' },
      { question: 'During Step 1 (Description), what kind of opinion words MUST a critic hold back?', answer: 'Value judgements ("ugly", "genius") and emotional interpretations ("depressing")—stick strictly to visible facts, objects, medium, and sizes.', explanation: 'Keeps foundation objective.' },
      { question: 'What is examined during Step 2 (Analysis)?', answer: 'How the Elements of Art (line, shape, colour, value) are organized through Principles of Design (balance, focal emphasis, contrast, rhythm).', explanation: 'Explains mechanical composition craftsmanship.' },
      { question: 'Compare the three classic Aesthetic Theories: Imitationalism, Formalism, and Emotionalism.', answer: 'Imitationalism values lifelike realism; Formalism values pure arrangement of elements/principles; Emotionalism values intense mood, empathy, or social message.', explanation: 'Different artworks excel under different lenses.' },
      { question: 'Give one constructive "Glow and Grow" critique comment for a classmate’s watercolour painting lacking depth.', answer: '"Glow: Your warm orange market umbrella stands out vividly! Grow: Try softening and cooling the distant rooftops lighter blue so your umbrella pops forward in depth."', explanation: 'Specific, polite, and actionable.' },
      { question: 'Why is Step 3 (Interpretation) incomplete if someone says "This painting means world peace" without pointing to actual visual evidence?', answer: 'Valid artistic interpretation must be grounded clearly in visual clues, symbols, colour moods, or poses observed in Description and Analysis.', explanation: 'Separates serious criticism from wild guessing.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 21,
    title: 'Digital Art & Illustration Basics',
    summary: 'Raster (Pixel: Photoshop/Procreate) vs Vector (Math Curves: Illustrator/CorelDRAW) Graphics, Resolution (DPI/PPI: 72 Web vs 300 Print), Digital Layers & Masks, Colour Modes (RGB vs CMYK), and Ethics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Step from charcoal pencils onto glowing tablet screens! Today’s Nigerian book illustrators, Afrobeats album artists, comic creators, and brand designers work natively across digital canvases—yet choosing Pixel vs Vector tools, mixing RGB screen light vs CMYK ink, or setting wrong DPI resolution can blur a brilliant billboard into blocky mud!',
    definitions: [
      { term: 'Raster (Bitmap) Graphics', meaning: 'Pixel-grid artwork (Photoshop, Procreate, GIMP) storing individual coloured squares—unmatched for painterly brushes & photos, yet turns blurry/pixelated if blown up past native resolution!' },
      { term: 'Vector Graphics', meaning: 'Mathematical Bézier curves & anchor points (Adobe Illustrator, CorelDRAW, Inkscape) scaling cleanly from a 1 cm button UP to a 20-metre highway billboard with RAZOR-SHARP edges forever!' },
      { term: 'Resolution (PPI / DPI)', meaning: 'Pixel/dot packing density: 72–96 PPI suffices for fast phone/web screens; 300 DPI minimum is MANDATORY for crisp print books, magazines, and sharp posters!' },
      { term: 'Digital Layers & Blending Modes', meaning: 'Stacked transparent acetate sheets keeping rough Sketch, clean Line-art, Flat Colour, and Soft Shadows cleanly separated for painless non-destructive edits!' },
      { term: 'RGB vs CMYK Colour Modes', meaning: 'RGB (Red-Green-Blue additive screen light) glows neon on phones/TVs; CMYK (Cyan-Magenta-Yellow-Key Black subtractive ink) matches physical paper printing presses accurately!' },
    ],
    formulas: [
      { label: 'Medium Selection Golden Rule', expression: 'Logos / Fonts / Icons / Billboards = VECTOR (CorelDRAW/Illustrator!)  |  Painterly Concept Art / Photos = RASTER (300 DPI Procreate/Photoshop!)', notes: 'Never deliver a small 72 PPI JPEG logo to a corporate printer—export clean Vector (.SVG / .PDF / .AI)!' },
      { label: 'Print vs Screen Setup Formula', expression: 'Screen/Instagram = RGB + 72–150 PPI (.PNG/.JPG)   |   Commercial Print Poster = CMYK + 300 DPI + 3 mm Bleed!', notes: '3 mm Bleed extends background colours slightly past cut lines so paper trimmers leave zero ugly white slivers!' },
    ],
    sections: [
      {
        heading: 'Raster vs Vector & Non-Destructive Layer Workflows',
        paragraphs: [
          'Imagine enlarging a hand-painted Raster sketch 500% onto a Lagos bus wrap: each tiny square pixel swells like blocky Lego stairs ("pixelation")! By contrast, Vector graphics recalculate exact math lines cleanly at ANY zoom level—making Vector king across Nigerian CorelDRAW print shops, brand logos, icons, and crisp comic typography.',
          'Meanwhile, digital painters using pressure-sensitive styluses on iPads/tablets rely on **Layers**: Layer 1 Sketch (20% opacity) -> Layer 2 Crisp Inking Lines -> Layer 3 Locked Flats -> Layer 4 **Multiply** Mode Shadow wash -> Layer 5 **Screen/Overlay** Sunlight glow—giving total Undo flexibility!',
        ],
      },
      {
        heading: 'Preventing Print Disasters: CMYK, 300 DPI & Ethics',
        paragraphs: [
          'Many beginners design dazzling electric-lime posters in RGB mode on bright laptop screens—only to gasp when commercial offset printers turn neon greens dull drab olive in CMYK ink! Always set print flyers to **300 DPI CMYK** right from File -> New! Finally, respect digital ethics: NEVER steal online artists’ work to mint fake NFTs or trace photos claiming zero credit, and understand watermark/attribution practices cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Vector Tools & File Formats', description: 'Illustrator, CorelDRAW, Inkscape, Figma -> saves .SVG, .AI, .CDR, .PDF.', example: 'Infinite-scaling corporate logos and crisp packaging die-lines.' },
      { name: 'Raster Tools & File Formats', description: 'Photoshop, Procreate, Krita, GIMP -> saves .PSD (layers), .PNG (transparent bg), .JPG.', example: 'Lush digital book-cover painting and photo retouching.' },
      { name: 'Print Prep Checklist', description: '300 DPI resolution, CMYK ink space, 3 mm Bleed, Converted/Outlined fonts.', example: 'Converting CorelDRAW fonts to Curves stops missing-font scrambled posters!' },
    ],
    characteristics: [
      'Vector art scales infinitely without fuzzy jagged edges; Raster art is locked permanently to original pixel dimensions.',
      'PNG preserves crisp see-through transparent backgrounds cleanly; JPEG shrinks file size cleanly via slight lossy compression.',
      'Print projects demand minimum 300 DPI + CMYK; Web/mobile projects stay lighter in RGB.',
      'Working non-destructively with separated Layers & Masks preserves editable base strokes forever.',
    ],
    advantages: [
      'Instant Ctrl+Z undo, non-destructive layers, and Multiply shading slash comic/illustration turnaround dramatically.',
      'Vector export guarantees spotless signage across business cards and towering billboards alike.',
      'Affordable apps like Krita and Inkscape empower Nigerian students without pricey subscriptions.',
    ],
    disadvantages: [
      'Designing print brochures accidentally at 72 PPI produces blurry unreadable fuzzy prints.',
      'Forgetting Ctrl+S cloud backups loses hours of drawing in sudden laptop power cuts.',
      'Glowing bright RGB screen neon colours shift noticeably duller when printed in CMYK paper ink.',
    ],
    table: {
      title: 'Raster vs Vector Digital Art Comparison',
      headers: ['Feature', 'Raster (Bitmap)', 'Vector Graphics'],
      rows: [
        ['Built From', 'Grid of coloured tiny pixels', 'Mathematical Bézier curves & coordinates'],
        ['Zooming Up 10×', 'Becomes blocky, jagged & blurry', 'Remains razor-sharp forever at ANY scale!'],
        ['Popular Software', 'Photoshop, Procreate, Krita, GIMP', 'Illustrator, CorelDRAW, Inkscape, Figma'],
        ['Common Formats', '.PSD, .PNG, .JPG, .TIFF', '.SVG, .AI, .EPS, .CDR, Vector .PDF'],
        ['Best Studio Role', 'Soft digital painting, comics shading, photo edit', 'Logos, typography, UI icons, billboard signs'],
      ],
    },
    diagram: {
      title: 'Clean 4-Layer Digital Illustration Stack',
      ascii:
        ' +--------------------------------------------+\n' +
        ' | LAYER 4: Soft Highlights (Screen/Add Mode) |\n' +
        ' | LAYER 3: Clean Dark Inking Lines           |\n' +
        ' | LAYER 2: Shadows (Multiply Mode 40%)       |\n' +
        ' | LAYER 1: Flat Solid Base Colours           |\n' +
        ' +--------------------------------------------+\n' +
        ' (Bottom: Faint Blue Rough Sketch Layer Hidden at Export!)',
      description: 'Isolating inks, flat colours, shadows, and glows onto distinct layers makes edits effortless.',
    },
    workedExamples: [
      {
        problem: 'A graphic student creates a crisp school magazine cover at 72 PPI in RGB mode inside Photoshop using a small 800×1000 px canvas. When sent to Shomolu printing press for A4 glossy magazines, the printer rejects the file! Give THREE exact technical fixes.',
        steps: [
          '1. Raise Resolution from 72 PPI -> 300 DPI at true physical A4 print size (approx. 2480 × 3508 px)!',
          '2. Convert Colour Mode from screen RGB -> print CMYK so glowing blues/greens match physical offset ink faithfully!',
          '3. Add 3 mm outer Bleed margins and set main logo/cover text inside Vector format (.PDF/.AI) cleanly!',
        ],
        answer: 'Rebuild at true A4 size at 300 DPI, convert RGB -> CMYK colour space, and include 3 mm bleed + vector text.',
      },
      {
        problem: 'Which file format should a freelance Nigerian designer send a client for: (a) Uploading a clean see-through logo onto a dark website header; (b) Scaling the master logo onto a 10-metre stadium banner?',
        steps: [
          '(a) Website header needing transparent background without white box = .PNG (or crisp web .SVG)!',
          '(b) 10-metre stadium banner requiring zero jagged blur at massive scale = Vector master (.SVG, .PDF, .AI, or .EPS)!',
        ],
        answer: '(a) .PNG (transparent web) or .SVG; (b) Vector (.SVG / .AI / .PDF) for infinite sharp scaling.',
      },
    ],
    keyPoints: [
      'Raster graphics use fixed pixel grids (great for painterly art & photos); Vector graphics use math curves scaling cleanly forever (logos/typography).',
      'Use 72–150 PPI RGB for screens and minimum 300 DPI CMYK + 3 mm bleed for commercial paper printing.',
      'Separate sketches, crisp inks, flats, and Multiply shadows onto clean non-destructive Layers.',
      'PNG supports transparent backgrounds cleanly; JPEG shrinks photos compactly; SVG/AI/PDF store infinite vectors.',
      'Respect digital copyright—never trace, scrape, or pass off other illustrators’ online art as original work.',
    ],
    topicSummary:
      'Modern digital visual fluency pairs Raster brushwork and non-destructive Layer workflows with scalable Vector precision—applying RGB 72 PPI rules for screens, 300 DPI CMYK + Bleed discipline for commercial presses, and honest digital attribution.',
    practiceQuestions: [
      { question: 'Explain the essential structural difference between Raster and Vector graphics.', answer: 'Raster images store fixed pixel grids (which blur if enlarged sharply); Vector graphics store mathematical lines and curves scaling crisply to any size.', explanation: 'Decides whether CorelDRAW/Illustrator or Photoshop fits best.' },
      { question: 'What minimum DPI resolution is standard for commercial high-quality paper printing vs basic web viewing?', answer: '300 DPI minimum for commercial print; 72–96 PPI for screens/web.', explanation: 'Ensures razor-sharp magazine print ink.' },
      { question: 'Why do commercial printers convert designs from RGB into CMYK?', answer: 'Screens emit RGB light directly, whereas paper presses layer Cyan, Magenta, Yellow, and Black ink pigments—CMYK prevents shocking muted colour shifts!', explanation: 'Bright neon RGB blues cannot print physically with CMYK ink.' },
      { question: 'Give one big advantage of using multiple Layers while painting digitally.', answer: 'Keeping ink lines, flat colours, shadows, and rough sketches separate lets artists adjust or repaint colours cleanly without smudging inked outlines.', explanation: 'Core non-destructive digital workflow.' },
      { question: 'Which common web image file format supports crisp transparent backgrounds—JPEG or PNG?', answer: 'PNG (supports alpha transparency cleanly; JPEG flattens backgrounds solid opaque).', explanation: 'Crucial for placing stickers or logos cleanly.' },
      { question: 'What is "Bleed" in print graphic setup?', answer: 'Extending background colours/images ~3 mm outside final trim lines so mechanical paper cutters never leave crooked white paper slivers along edges.', explanation: 'Essential print-shop prep standard.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 22,
    title: 'Cultural Preservation & Museums',
    summary: 'Role of Museums & Galleries (Collect, Conserve, Research, Exhibit, Educate), Preventive Conservation (Humidity, UV Light, Pest Care), NCMM Nigeria, National Gallery of Art (NGA), and Artifact Restitution.',
    readMinutes: 15,
    notes: [],
    introduction:
      'What separates a dusty antique storeroom from a living Museum? Museums are memory sanctuaries preserving a nation’s soul! Whether safeguarding 1,000-year-old Igbo-Ukwu bronze shells against tropical rot, curating contemporary Ben Enwonwu paintings at Nigeria’s National Gallery of Art, or welcoming returning Benin Bronzes home, Cultural Preservation anchors collective identity.',
    definitions: [
      { term: 'Museum (ICOM Definition)', meaning: 'Permanent, accessible non-profit institution researching, collecting, conserving, interpreting, and exhibiting tangible & intangible heritage for public education and delight.' },
      { term: 'Museum vs Art Gallery', meaning: 'MUSEUM preserves historical/cultural artifacts mainly permanently for public study & heritage (NOT for retail sale!); GALLERY displays artworks (often contemporary works FOR SALE to collectors!).' },
      { term: 'Preventive Conservation', meaning: 'Controlling museum temperature, ~50% relative humidity, UV light filters, clean archival boxes, and insect monitoring BEFORE rot or cracks ever force risky glue repairs!' },
      { term: 'Curator vs Conservator', meaning: 'CURATOR researches collections, selects exhibition themes, and writes educational stories; CONSERVATOR is the trained scientist cleaning, stabilizing, and arresting physical decay safely!' },
      { term: 'Restitution / Repatriation', meaning: 'Legal and ethical return of looted colonial heritage artifacts (such as 1897 Benin Bronzes) from foreign museums back to their rightful home nations and royal palaces.' },
    ],
    formulas: [
      { label: 'Five Core Pillars of Every Museum', expression: 'Acquire/Collect ─▶ Conserve ─▶ Research/Catalog ─▶ Exhibit ─▶ Educate!', notes: 'Missing Research or Education turns priceless treasures into silent warehouse junk!' },
      { label: 'Nigerian Visual Heritage Twin Giants', expression: 'NCMM (Ancient Artifacts & National Museums, Onikan/Jos/Benin!)  |  NGA (National Gallery of Art: Modern Painting/Sculpture!)', notes: 'Wait: Private landmarks like Nike Art Gallery (Lekki) & Yemisi Shyllon Museum (Pan-Atlantic Univ.) powerfully partner too!' },
    ],
    sections: [
      {
        heading: 'Guarding Fragile Nigerian Art Against Tropical Decay',
        paragraphs: [
          'Nigeria’s climate tests museum conservation severely: coastal Lagos humidity breeds black fungus moulds onto old oil canvases and woven raffia masks, whereas dry dusty Harmattan winds shrink and crack ancient Yoruba wooden carvings! Skilled **Conservators** keep gallery Relative Humidity steady around **45–55%**, swap harsh sunlight UV bulbs for low-heat museum LEDs (stopping Adire cloth fading!), wear lint-free white cotton/nitrile gloves when touching metal bronzes (skin salt etches brass!), and prohibit flash photography inside sensitive textile rooms.',
        ],
      },
      {
        heading: 'Museums in Nigeria & Global Benin Restitution Victory',
        paragraphs: [
          'Led by **NCMM** (National Museums across Lagos Onikan, Jos’s iconic Nok & Architecture Museum, Benin City, Ife, Kano Gidan Makama, Oron, Esie) alongside the **National Gallery of Art (NGA)** and dazzling private spaces like **Nike Art Gallery** (Africa’s largest private art complex!) and **Yemisi Shyllon Museum of Art**, Nigerian preservation is booming! Globally, Nigeria’s sustained diplomacy has secured historic legal returns of Benin Bronzes from institutions across Germany, the UK, and the US.',
        ],
      },
    ],
    typesList: [
      { name: 'National / Heritage Museums (NCMM)', description: 'Archaeology, ethnography, traditional crafts, historical monuments.', example: 'National Museum Lagos Onikan, Jos Museum (MOTNA Nigerian architecture park), Benin Museum.' },
      { name: 'Contemporary Art Galleries (NGA & Private)', description: 'Modern fine paintings, prints, installations, artist workshops & sales.', example: 'National Gallery of Art (NGA), Nike Art Gallery Lekki, Terra Kulture.' },
      { name: 'Open-Air / Site Museums', description: 'Preserving sacred forests and architecture right inside original natural landscapes.', example: 'Osun-Osogbo Sacred Grove, Esie Soapstone Museum, Sukur Hills.' },
    ],
    characteristics: [
      'NEVER use camera flash near old watercolours, parchment manuscripts, or vegetable-dyed indigo cloths—cumulative flash light bleaches pigments!',
      'Museum objects receive unique permanent Accession Numbers (catalog registry) tracking origin ("provenance").',
      'Museum workers wear clean cotton/nitrile gloves handling metals, ivory, and raw textiles so oily fingerprint acid never corrodes.',
      'True Conservation respects original craft cleanly—never repainting cracks blindly with shiny modern hardware varnish!',
    ],
    advantages: [
      'Safeguards priceless Nigerian heritage for grandchildren long after creators pass.',
      'Educates thousands of visiting school students through live tangible history beyond dry textbooks.',
      'Clean provenance catalogs expose illegal smuggling rings looting rural shrines.',
    ],
    disadvantages: [
      'Erratic municipal power strains 24/7 dehumidifiers inside tropical storage vaults.',
      'Underfunded security leaves remote town shrines vulnerable to antique smugglers.',
      'Misguided "restorations" using cheap modern varnish destroy historic patinas permanently.',
    ],
    table: {
      title: 'Museum vs Commercial Gallery & Curator vs Conservator',
      headers: ['Comparison Pair', 'Role A', 'Role B'],
      rows: [
        ['Institution Type', 'Museum (Public non-profit heritage, NOT for sale)', 'Commercial Gallery (Exhibits & sells art for income)'],
        ['Key Professional', 'Curator (Theme research, labels, exhibitions)', 'Conservator (Science cleaning, humidity & structural care)'],
        ['Nigerian Agency', 'NCMM (Antiquities, National Museums & Monuments)', 'NGA (Modern/Contemporary Fine Art promotion & collection)'],
      ],
    },
    diagram: {
      title: 'Enemies of Artworks & Preventive Conservation Shields',
      ascii:
        '  UV Sun/Flash ─▶ Bleaches Textiles/Watercolour  ──▶ [Shield: UV Filters & Zero Flash!]\n' +
        '  Humidity >70% ─▶ Mould & Canvas Rot             ──▶ [Shield: 50% RH Climate Control!]\n' +
        '  Dry Harmattan ─▶ Cracks Carved Timber           ──▶ [Shield: Sealed Display Vitrine!]\n' +
        '  Bare Fingers  ─▶ Corrosive Oil Marks on Brass   ──▶ [Shield: Nitrile / Cotton Gloves!]',
      description: 'Preventive conservation stops chemical and biological decay before damage occurs.',
    },
    workedExamples: [
      {
        problem: 'Two enthusiastic tourists visit a Nigerian National Museum housing 400-year-old dyed royal robes and brass hip-masks. One whips out her camera using bright flash; the other leans over a velvet rope to stroke a brass plaque with bare sweaty fingers! Explain concisely why security stops BOTH.',
        steps: [
          '1. Camera Flash -> Intense ultraviolet/light bursts permanently fade fragile natural plant dyes across textiles and historic papers cumulatively over thousands of flashes!',
          '2. Bare Fingers on Brass -> Human skin secretes salty acidic sweat oils that chemically etch ugly permanent fingerprint corrosion scars onto antique bronze and brass surfaces!',
        ],
        answer: 'Flash light bleaches fragile organic pigments over time, while bare sweaty fingers etch permanent corrosive scars onto bronze.',
      },
      {
        problem: 'Differentiate neatly between a Museum CURATOR and a Museum CONSERVATOR.',
        steps: [
          '1. CURATOR = academic storyteller & exhibition planner who researches history, designs gallery layouts, and writes clear wall labels.',
          '2. CONSERVATOR = hands-on chemistry/material specialist monitoring humidity, fighting insects/mould, and safely stabilizing damaged wood, paper, or brass.',
        ],
        answer: 'Curator researches & organizes exhibitions; Conservator scientifically treats and preserves physical artworks.',
      },
    ],
    keyPoints: [
      'Museums fulfill five public duties: Collect, Conserve, Research, Exhibit, and Educate—distinct from retail Galleries.',
      'Curators plan exhibitions and research; Conservators protect physical artworks scientifically.',
      'Preventive Conservation regulates ~50% humidity, blocks harsh UV/flash rays, wears gloves, and monitors insects.',
      'Nigeria’s NCMM oversees heritage Museums & looted Benin Bronze restitution; NGA champions contemporary visual art.',
      'Record full Accession numbers and Provenance carefully to foil illegal antiquities smuggling.',
    ],
    topicSummary:
      'Museums and Cultural Preservation unite NCMM heritage sanctuaries, NGA contemporary collections, private Nigerian galleries, scientific Preventive Conservation (~50% RH, zero flash, gloved handling), and global restitution to guard living identity cleanly.',
    practiceQuestions: [
      { question: 'List the five core functions of a public Museum.', answer: 'Collecting/Acquiring, Conserving, Researching/Cataloguing, Exhibiting, and Educating the public.', explanation: 'International ICOM standard.' },
      { question: 'Distinguish between a Museum Curator and an Art Conservator.', answer: 'A Curator researches works, selects exhibition themes, and directs display storytelling; a Conservator applies scientific preservation to prevent or stabilize physical decay.', explanation: 'Distinct complementary roles.' },
      { question: 'Why do museum rules ban camera flash photography inside antique textile and watercolour rooms?', answer: 'Intense cumulative UV/light bursts fade delicate organic plant dyes and pigments permanently.', explanation: 'Preventive light conservation.' },
      { question: 'Name Nigeria’s federal agency overseeing antiquities/museums AND the separate body dedicated to modern fine art.', answer: 'NCMM (National Commission for Museums & Monuments) for antiquities/museums; NGA (National Gallery of Art) for contemporary fine arts.', explanation: 'Both sustain Nigerian visual culture.' },
      { question: 'Explain what "Restitution" (Repatriation) means regarding the 1897 Benin Bronzes.', answer: 'Returning unlawfully looted cultural treasures from foreign museums back to their rightful country and communities of origin.', explanation: 'Major ethical breakthrough globally today.' },
      { question: 'Why should museum handlers wear clean cotton or nitrile gloves when lifting brass sculptures?', answer: 'Natural skin oils and salty perspiration stain and chemically corrode metallic patinas over time.', explanation: 'Basic archival handling rule.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 23,
    title: 'Art Entrepreneurship & Pricing',
    summary: 'Monetizing Visual Skills (Portraits, Print Drops, Textile Brands, Murals, Design Freelancing), Scientific Art Pricing Formula, Commission Contracts & Deposits, Portfolio/Instagram Curation, and Certificates of Authenticity.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Forget the stale lie of the "starving artist"! Visual Arts powers booming profitable enterprises—from portrait studios and mural agencies to Adire fashion labels, UI/branding freelancers, comic studios, and framed wall-print shops! Turning creative gifts into respected livelihood demands smart pricing, clear contracts, and polished presentation.',
    definitions: [
      { term: 'Art Entrepreneurship', meaning: 'Turning visual craft, design, or fine art skill cleanly into sustainable income using clear branding, repeatable products (prints/merch!), contracts, and smart costing.' },
      { term: 'Original vs Limited Print Run', meaning: 'ORIGINAL: 1 unique hand-painted canvas sold at premium price; LIMITED PRINT: affordable signed crisp reproductions scaling 1 painted painting into 30–100 paying collectors!' },
      { term: 'Commission Agreement', meaning: 'Written contract locking custom client artwork size, medium, final price, 50% NON-REFUNDABLE upfront deposit, max 2 revision rounds, and balance-before-delivery terms!' },
      { term: 'Certificate of Authenticity (COA)', meaning: 'Signed numbered paper card accompanying original paintings/editions verifying artist signature, title, year, dimensions, and medium—boosting collector resale trust!' },
      { term: 'Gallery Commission Split', meaning: 'Standard consignment arrangement where a physical art gallery takes ~30%–50% of selling price in exchange for curating, hosting wine previews, and selling to VIP collectors.' },
    ],
    formulas: [
      { label: 'Honest Art Pricing Formula (No Guessing!)', expression: 'Price = (Direct Materials × 2) + (Skill Hours × Hourly Rate) + Frame/Shipping + Gallery Margin (if any)', notes: 'Always price consistently by Square Area (cm²) or Linear Dimensions (H + W × Rate) so bigger canvases never cost absurdly less per cm!' },
      { label: 'Golden Freelance / Commission Payment Rule', expression: '50% Non-Refundable Deposit BEFORE Sketching ─▶ Client Approves Rough Sketch ─▶ 50% Final Balance BEFORE Release/Shipping!', notes: 'Never deliver unwatermarked high-res files or finished portraits before receiving full 100% balance!' },
    ],
    sections: [
      {
        heading: 'Pricing Confidently & Selling Prints Alongside Originals',
        paragraphs: [
          'New artists hurt themselves two opposite ways: underpricing 40-hour portraits at pocket-money rates (burning out broke!), OR demanding millionaire sums randomly without exhibition track record! Using a clear Linear Inch/Centimetre OR Hourly-Plus-Materials formula builds calm transparent quotes collectors respect instantly. Smart creatives build **Dual Revenue Tiers**: premium original canvases for high collectors PLUS crisp signed framed Giclée prints, tote bags, greeting cards, or enamel mugs from the same art so students and young professionals can buy too!',
        ],
      },
      {
        heading: 'Contracts, Deposits, Portals & Self-Promotion',
        paragraphs: [
          'Verbal WhatsApp promises vanish when fussy clients reject custom portraits after 20 hours of oil work! Always text or PDF a crisp 1-page **Commission Brief**: confirm exact size, photo reference clarity, 50% upfront deposit (non-refundable once work starts), **sketch approval milestone**, and maximum 2 small tweak rounds before final frame! Curate a tidy **Portfolio Website / Behance / Instagram Grid** showing sharp glare-free finished pieces + engaging short 15-second timelapse process reels alongside a signed **COA** inside every parcel.',
        ],
      },
    ],
    typesList: [
      { name: 'Fine Art Originals & Prints', description: 'Gallery portraits, wildlife/cultural paintings + affordable signed limited prints.', example: 'Selling original ₦450k canvas + 30 numbered ₦25k A3 museum prints!' },
      { name: 'Applied Design & Murals', description: 'Logos/branding, Nollywood film storyboards, cafe/hotel interior wall murals, Adire clothing brands.', example: 'Painting bold African botanical mural walls for Lekki cafes & boutique hotels.' },
      { name: 'Art Education & Workshops', description: 'Paid weekend "Sip & Paint" / youth summer clay/tie-dye classes and digital Procreate tutorials.', example: 'Hosting joyful Saturday outdoor sketching & Adire classes for tourist families.' },
    ],
    characteristics: [
      'Consistent pricing scales predictably with canvas area/size rather than mood.',
      'Requiring 50% upfront commission deposits immediately filters serious buyers from time-wasters.',
      'Sending a signed Certificate of Authenticity (COA) raises buyer pride and future gallery resale value.',
      'Passive print/merchandise copies multiply earnings off hours already painted once!',
    ],
    advantages: [
      'Multiple diverse income pipes (commissions + print drops + design freelance + workshops) smooth seasonal slumps.',
      'Clear 2-revision limits protect artists from endless free redesign loops.',
      'Digital portfolios reach global Lagos diaspora and overseas collectors cleanly without leaving your desk.',
    ],
    disadvantages: [
      'Skipping upfront deposits leaves broke artists holding unsellable portraits of flaky clients’ aunts.',
      'Undercharging wildly lowers perceived craft prestige—collectors subtly trust confident fair rates!',
      'Shipping uncrated fragile glass frames by careless interstate buses leads to expensive smashed glass claims.',
    ],
    table: {
      title: 'Art Pricing & Freelance Contract Essentials',
      headers: ['Business Step', 'Rookie Error', 'Pro Art Entrepreneur Standard'],
      rows: [
        ['Quoting Commissions', 'Randomly guessing "just bring anything"', 'Clear formula: Materials + (Hours × Rate) + Size consistency'],
        ['Client Deposits', 'Start painting 100% free on verbal trust', '50% Non-Refundable Deposit BEFORE pencil touches canvas!'],
        ['Gallery Split', 'Charging ₦100k direct vs ₦100k at gallery (losing money!)', 'Keep unified retail price across both (gallery earns its 30–40% for VIP marketing!)'],
        ['Delivery & Auth', 'Hand over bare unwrapped canvas', 'Bubble-wrapped clean parcel + signed Certificate of Authenticity (COA)!'],
      ],
    },
    diagram: {
      title: 'Bulletproof 4-Step Commission Payment Workflow',
      ascii:
        ' [1. Brief + Quote] ─▶ [2. 50% Deposit PAID] ─▶ [3. Rough Sketch Approved]\n' +
        '                                                        │\n' +
        ' [5. Deliver Parcel + Signed COA!] <── [4. Final 50% Balance PAID!]',
      description: 'Staged milestones protect both the client’s artistic expectations and the artist’s hard labour.',
    },
    workedExamples: [
      {
        problem: 'A portrait artist accepts a 60×80 cm acrylic commission spending ₦28,000 on stretched canvas, heavy acrylic paints, and pine frame, plus 25 focused painting hours valued at ₦4,000/hr. Calculate a fair direct retail price AND compute the exact 50% upfront deposit + final balance.',
        steps: [
          '1. Materials & Frame: ₦28,000 (or 2× raw supplies/frame overhead—let’s take direct cost ₦28,000 + 25 hrs × ₦4,000 = ₦100,000 labour -> ₦128,000; or using 2× materials margin: ₦56,000 + ₦100,000 = ₦156,000 clean buffer!). Let’s round cleanly: Total Quote = ₦150,000 (covers ₦28k supplies, ₦100k labour, ₦22k studio overhead!).',
          '2. 50% Upfront Deposit before starting = 0.50 × ₦150,000 = ₦75,000.',
          '3. Final Balance upon photo approval before delivery = ₦75,000.',
        ],
        answer: 'Fair Quote ≈ ₦150,000–₦156,000; Deposit = 50% upfront, Balance = 50% before final handover.',
      },
      {
        problem: 'Should an artist sell a painting for ₦200,000 inside an exhibition gallery (taking 40% commission) while secretly telling buyers on Instagram "DM me directly for ₦120,000!"? Explain why or why not.',
        steps: [
          '1. NEVER undercut partner galleries publicly or quietly! Galleries invest rent, lighting, wine previews, and VIP marketing to launch your career.',
          '2. Undercutting destroys professional gallery trust immediately (getting you blacklisted cleanly!) and confuses collectors about your true market value. Maintain ONE unified retail price everywhere!',
        ],
        answer: 'No—undercutting breaks gallery trust and destabilizes market value; keep consistent retail prices across studio and gallery.',
      },
    ],
    keyPoints: [
      'Price artwork consistently using transparent formulas covering Materials, Skilled Hours, Overhead, and Size.',
      'Always lock custom commissions behind a written Brief, Sketch Approval, and 50% Non-Refundable Deposit.',
      'Build multiple income tiers: luxury Originals + affordable Signed Prints + Design Freelance/Murals + Workshops.',
      'Issue a signed Certificate of Authenticity (COA) with every original or numbered edition.',
      'Maintain consistent retail prices—never undercut galleries showcasing your work.',
    ],
    topicSummary:
      'Sustainable Visual Art Entrepreneurship combines scientific art pricing, ironclad 50%-deposit commission contracts, multi-tiered print/workshop streams, glare-free social portfolios, gallery integrity, and signed Certificates of Authenticity.',
    practiceQuestions: [
      { question: 'Why should an artist collect a 50% non-refundable deposit BEFORE beginning a custom portrait commission?', answer: 'Covers upfront canvas/paint expenses immediately and proves genuine buyer commitment so sudden cancellations do not waste days of unsellable labour.', explanation: 'Protects studio cashflow.' },
      { question: 'What is a "Certificate of Authenticity" (COA) and what five details does it list?', answer: 'A signed document certifying an artwork’s genuineness—listing Artist Name/Signature, Title, Year, Medium, Dimensions (plus Edition # if print).', explanation: 'Supports long-term collector resale value.' },
      { question: 'Explain how selling "Limited Fine Art Prints" helps young artists earn more sustainably.', answer: 'Allows dozens of budget-conscious fans to afford numbered ₦20k–₦40k prints of one original painting already completed, scaling revenue without repainting 30 originals.', explanation: 'Builds broad lifelong collector fans.' },
      { question: 'State one risk of wildly underpricing skilled multi-week artworks just to make a quick sale.', answer: 'Leads to rapid artist financial burnout AND signals low perceived quality to serious art buyers.', explanation: 'Price fairly for hours and mastery.' },
      { question: 'What is a "Revision Limit" inside a graphic design or commission contract?', answer: 'An upfront clause capping free changes (e.g., max 2 minor sketch edits) so clients cannot demand endless unpaid redraws after final painting.', explanation: 'Protects project timelines.' },
      { question: 'Give three viable careers combining Visual Arts skills beyond selling standalone gallery canvases.', answer: 'Brand/UI Graphic Designer, Nollywood Set/Storyboard Artist, Muralist, Textile Fashion Entrepreneur, Museum Conservator, or Art Educator.', explanation: 'Visual design permeates every modern industry.' },
    ],
  },
  {
    id: 'sss-visual-arts-t3-s8',
    levelId: 'sss',
    subjectId: 'sss-visual-arts',
    term: 'Third Term',
    order: 24,
    title: 'Craft Ethics & Originality',
    summary: 'Original Creativity vs Unlawful Plagiarism, Visual Copyright & Creative Commons, Cultural Appropriation vs Respectful Cultural Appreciation, Sustainable Toxic-Free Studio Disposal, and Exam Readiness.',
    readMinutes: 15,
    notes: [],
    introduction:
      'True artists leave the world richer, not stolen or poisoned! Beyond flashy brushwork stands quiet moral character: citing inspiring references honestly without tracing stolen photos, respecting sacred ethnic motifs without cheap disrespect, handling lead/solvent wastes safely away from rivers, and protecting personal creative authenticity.',
    definitions: [
      { term: 'Artistic Originality vs Plagiarism', meaning: 'ORIGINALITY synthesizes lived observation, personal memory, and honest study into your unique visual voice; PLAGIARISM copies another living artist’s finished photo/design directly and claims false authorship!' },
      { term: 'Visual Copyright & Fair Use', meaning: 'Automatic legal protection granting visual creators exclusive right over copying, selling, and adapting their artwork from the moment it takes fixed tangible form—with narrow educational critique exceptions.' },
      { term: 'Cultural Appreciation vs Appropriation', meaning: 'APPRECIATION learns respectfully, credits originators, pays fair community artisans, and honours sacred limits; APPROPRIATION steals sacred or marginalized patterns purely for shallow profit/mockery without credit!' },
      { term: 'Studio Environmental Ethics', meaning: 'Safe containment and disposal of toxic solvents (turpentine), heavy-metal pigments (cadmium/lead), caustic Adire dye baths, and silica clay dust rather than pouring toxins down street drains!' },
      { term: 'AI Art & Attribution Ethics', meaning: 'Never entering synthetic AI prints or uncredited traced overlays into hand-drawn fine-art contests or passing machine renders off as hand-painted originals!' },
    ],
    formulas: [
      { label: 'Honest Inspiration vs Copying Test', expression: 'Study 3+ References + Sketch From Real Observation + Transform Composition & Mood = Original!  |  Trace 1 Artist’s Exact Photo = Plagiarism!', notes: 'Wait: Copying classical Renaissance/Ife masterpieces strictly in sketchbooks for private study is ethical IF clearly labelled "Study after..." and NEVER sold as original!' },
      { label: 'Zero-Harm Studio Safety Chain', expression: 'Water-Based Eco Swaps + Ventilation Masks + Oily Rag Metal Bins + Never Pour Caustic/Turpentine Down Household Sinks!', notes: 'Turpentine-soaked oil rags self-combust spontaneously in crumpled rubbish baskets if stacked unventilated—soak in water metal cans!' },
    ],
    sections: [
      {
        heading: 'Navigating Copyright, Reference Photos & Sacred Heritage Respectfully',
        paragraphs: [
          'Every artist studies great predecessors—even Picasso studied African masks! Yet copying someone else’s copyrighted Instagram photograph pixel-for-pixel onto canvas to win contests or sell prints violates copyright AND stalls your own artistic growth! Always shoot your **own reference photos**, paint directly from **still life/live models**, OR combine multiple free **Public Domain / Creative Commons (CC0)** references transformed boldly into your own lighting, palette, and story! Respect sacred Nigerian royal patterns and shrine icons rather than slapping sacred initiation regalia thoughtlessly onto cheap slippers.',
        ],
      },
      {
        heading: 'Green Studio Chemistry & Personal Artistic Integrity',
        paragraphs: [
          'Art schools teach craft ethics inside the sink too: rinse brushes thoughtfully, separate toxic Cadmium/Lead paint sludge cleanly into hazardous collection jars, never dump caustic soda indigo dye baths onto vegetable gardens or fish streams, wet-wipe ceramic bone-dry silica clay dust instead of dry sweeping lungs, and keep airtight metal water-filled cans for linseed-soaked rags (which literally ignite via oxidation heat!). Integrity seals your name as someone collectors, exam boards, and communities trust unconditionally.',
        ],
      },
    ],
    typesList: [
      { name: 'Copyright & Attribution Integrity', description: 'Original sketches, own photo references, crediting influences ("after Olowe / Ben Enwonwu").', example: 'Declining client demands to forge another artist’s signature or exact viral print.' },
      { name: 'Cultural Heritage Respect', description: 'Learning genuine meanings behind Igbo Uli, Yoruba Adire, or Benin emblems and crediting/compensating living guilds.', example: 'Collaborating fairly with local Abeokuta Adire mothers instead of mass-faking printed imitations.' },
      { name: 'Eco-Safe Studio Disposal', description: 'Odourless mineral spirits, closed clay-dust mopping, oil-rag fire tins, neutral dye disposal.', example: 'Neutralizing alkaline textile baths before safe municipal treatment.' },
    ],
    characteristics: [
      'Visual copyright protects fixed artworks automatically the moment they are drawn, sculpted, or snapped—even before government filing!',
      'Using someone else’s watermarked or copyrighted art/photo directly without permission infringes copyright even if hand-painted onto canvas!',
      'Cultural appreciation builds fair partnerships and honours origin stories; appropriation exploits silently.',
      'Linseed-oil rags generate slow oxidation heat and MUST be soaked flat or sealed inside metal safety cans.',
    ],
    advantages: [
      'True original voice earns lasting respect, gallery prizes, and undeniable exam authenticity.',
      'Safe clean studio habits preserve artists’ lungs, eyesight, and neighbourhood streams for decades.',
      'Ethical guild partnerships keep traditional Nigerian art economies thriving.',
    ],
    disadvantages: [
      'Plagiarism scandals permanently destroy university scholarships and professional reputations.',
      'Eco-friendly mineral solvents and non-toxic pigments cost slightly more upfront than cheap hazardous chemicals.',
      'Careless studio waste habits trigger painful skin allergies, asthma, and tragic studio fires.',
    ],
    table: {
      title: 'Ethical vs Unethical Choices Across Studio Situations',
      headers: ['Studio Situation', 'Unethical Shortcut', 'Ethical Artist Standard'],
      rows: [
        ['Contest Painting Reference', 'Trace 1 viral Pinterest photo directly', 'Shoot your own photo / draw live models & original still life'],
        ['Studying Old Masters', 'Erase artist name and claim as yours', 'Sketch thoughtfully in study journal labelled "Study after..."'],
        ['Oily Turpentine Rags', 'Stuff crumpled oily rags in plastic trash bin', 'Lay flat to dry outdoors OR store inside water-sealed metal bin!'],
        ['Adire / Heritage Crafts', 'Buy factory plastic knockoffs claiming "handmade"', 'Partner fairly with artisan guilds, credit heritage, sell honest work'],
        ['Digital / AI Tools', 'Submit pure AI prompt art into hand-drawn competition', 'Abide strictly by contest rules and disclose medium honestly'],
      ],
    },
    diagram: {
      title: 'From Raw Inspiration to Authentic Original Art',
      ascii:
        ' [Observation of Real Life + Heritage Study + Own Sketches]\n' +
        '                            │\n' +
        '                            v\n' +
        '        (Filtered Through YOUR Composition, Palette & Story)\n' +
        '                            │\n' +
        '                            v\n' +
        '             [PROUD ORIGINAL SIGNED ARTWORK!]',
      description: 'Borrowing visual grammar respectfully while inventing fresh composition breeds true originality.',
    },
    workedExamples: [
      {
        problem: 'A brilliant SS3 student prepares her WAEC/exhibition painting by printing a professional Lagos photographer’s copyrighted portrait straight off Instagram, grid-copying EVERY shadow line 100% identically in oil paint, and signing her name boldly as "Original Creation". Explain BOTH the legal/ethical flaw AND how she could transform this lawfully!',
        steps: [
          '1. Flaw: Tracing/copying another living creator’s exact copyrighted photograph without license or attribution infringes copyright law ("Derivative Unauthorized Copy") and commits artistic plagiarism!',
          '2. Ethical Fix: Ask a classmate or family member to pose live under natural morning window light, snap her OWN original angle/lighting photos, sketch original drapery adjustments, and compose a fresh personal background!',
        ],
        answer: 'Unauthorized grid-copying of another’s photo infringes copyright; shoot own live model references or transform original composition.',
      },
      {
        problem: 'Why MUST oil-painting studios NEVER toss balled-up linseed-oil and turpentine paper towels inside dry wooden/plastic wastebaskets at closing time?',
        steps: [
          '1. Linseed oil cures via exothermic (heat-releasing!) oxidation.',
          '2. Crumpled tightly inside a dry bin, trapped heat builds silently for hours until rags burst spontaneously into deadly studio fire overnight! Always spread flat outdoors or drop into lidded water-filled metal safety cans!',
        ],
        answer: 'Linseed oil oxidizes exothermically—crumpled oily rags trap heat and ignite spontaneously; store in lidded water metal safety cans.',
      },
    ],
    keyPoints: [
      'Originality grows from live observation, personal sketches, and honest heritage synthesis—never tracing others’ copyrighted works.',
      'Visual copyright vests automatically upon creation; always shoot your own photo references or use licensed/CC0 material.',
      'Practice Cultural Appreciation (crediting & paying living artisans) rather than exploitative Cultural Appropriation.',
      'Dispose of caustic dyes, heavy-metal sludge, clay dust, and oil-soaked rags safely away from drains and fire hazards.',
      'Disclose media truthfully—never pass digital prints or AI generations off falsely as handmade drawings.',
    ],
    topicSummary:
      'True artistic mastery crowns technical skill with ethical integrity—championing original live observation, faithful visual copyright respect, dignified cultural appreciation, fire-and-water-safe studio hygiene, and honest attribution.',
    practiceQuestions: [
      { question: 'Differentiate between ethical artistic "Study" vs unlawful "Plagiarism".', answer: 'A Study openly credits the master ("Study after Ben Enwonwu") strictly for personal learning without selling as original; Plagiarism hides the source and claims another’s finished work as your own.', explanation: 'Transparency separates learning from theft.' },
      { question: 'Compare Cultural Appreciation vs Cultural Appropriation in Nigerian textile/visual arts.', answer: 'Appreciation learns sacred/historical context respectfully, gives clear credit, and pays genuine artisans fairly; Appropriation profits off marginalized motifs carelessly without credit or respect.', explanation: 'Respectful exchange builds mutual pride.' },
      { question: 'Explain the dangerous fire hazard of balled-up linseed-oil rags in an art studio.', answer: 'Linseed oil releases heat as it oxidizes; crumpled in a dry trash bin, trapped heat can trigger spontaneous fire hours later.', explanation: 'Immerse in lidded water-filled metal cans.' },
      { question: 'Why does changing an artist’s Instagram photo from blue to purple in Photoshop STILL infringe copyright if shared/sold without permission?', answer: 'Minor colour filters still rely substantially on the original photographer’s protected framing, lighting, and pose without transformative creative distance or license.', explanation: 'Always create original photography or obtain license.' },
      { question: 'Give one safe habit when cleaning dry terracotta/stoneware clay dust off pottery tables.', answer: 'Wipe smoothly with a wet damp sponge and mop wet rather than dry-sweeping airborne silica dust into lungs.', explanation: 'Prevents silicosis lung disease.' },
      { question: 'Why is honesty about mediums (e.g., Digital Print vs Hand-Painted Oil vs AI-Assisted) vital for career longevity?', answer: 'Collectors and exhibition juries revoke lifelong trust and blacklist artists caught misrepresenting reproductions or AI outputs as hand-crafted originals.', explanation: 'Integrity builds durable artistic reputation.' },
    ],
  },
];
