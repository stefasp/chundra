// products.js — Chundra
// status: available | sold | unavailable (unavailable pieces are hidden in Shop)
// featured: true → show in the Work portfolio; defaults to false
// featuredImage: optional replacement image path, e.g. images/featured/ariadna.png
// fragile: true → 4cm bubble-wrap padding on all sides
// packingEfficiency: 0=occupies full volume, 1=lots of free space around piece
// dimsFramed: framed dimensions used for shipping calc when present
// shippingNote: overrides auto-calc, shows custom quote message

const PRODUCTS = {


  flyingpendant: {
    id: 'flyingpendant', name: 'Flying pendant and chain', subtitle: 'Folk charm',
    category: ['jewellery'], status: 'available', wholesaleAvailable: true,
    price: 39, fragile: true,
    dims: { w: 5.5, h: 7, d: 0.18 },
    weight: 0.1, productionCost: 3, hoursWorked: 2, packingEfficiency: 0.10,
    materials: 'Ceramic',
    certificate: 'CH-CER-2026-013',
    description: `One-of-a-kind Clay Necklace. Inspired by contemporary folk aesthetics, this handcrafted ceramic pendant brings a quiet sense of originality to any outfit. Light enough for everyday wear, yet expressive enough to become a signature piece.`,
    images: ['images/flying-01.png', 'images/flying-02.png', 'images/flying-03.png', 'images/flying-04.png'],
  },
  catpendant: {
    id: 'catpendant', name: 'Cat pendant and choker', subtitle: 'Gothic glam charm',
    category: ['jewellery'], status: 'available', wholesaleAvailable: true,
    price: 39, fragile: true,
    dims: { w: 4.5, h: 11, d: 0.18 },
    weight: 0.1, productionCost: 3, hoursWorked: 2, packingEfficiency: 0.50,
    materials: 'Ceramic',
    description: `One-of-a-kind Clay Necklace. Inspired by cute glam gothic aesthetics, this handcrafted ceramic pendant brings a quiet sense of originality to any outfit.`,
    images: ['images/cat-pendant-01.png', 'images/cat-pendant-02.png'],
  },

  // ─── GUARDIANAS ────────────────────────────────────────────────

  ariadna: {
    id: 'ariadna', name: 'Ariadna', subtitle: 'a quiet enigma', featured: true,
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    collection: 'Becoming',
    price: 152, fragile: true,
    dims: { w: 17, h: 32.5, d: 16.5 },
    weight: 1.42, productionCost: 10, hoursWorked: 4, packingEfficiency: 0.62,
    materials: 'Mixed — ceramic, acrylic paint, textile, matte varnish',
    certificate: 'CH-CER-2026-006',
    description: `Ariadna holds a mysterious, somewhat somber presence, yet vibrates with color and life. There is something luminous in her contrasts. She seems to stand at the threshold of something unresolved, as if facing a crossroads not entirely her own. And yet, she does not resist it. She embraces it, making it her own with grace and joy.

Ariadna is not forced into a direction; she builds her own path.

I have come to realize that we are part of a much bigger story, yet the fragment we are meant to contribute is entirely our own. We need to learn to recognize what belongs to us, what has been given to us, and what we choose to do with it.

I see in Ariadna the determination to take ownership of one's life: to let go of what no longer feels right, to hold on to what we love, and to follow the things in which we have found meaning.`,
    images: [
      'images/ariadna-01.png',
      'images/ariadna-02.png',
      'images/ariadna-03.png',
      'images/ariadna-04.png',
      'images/ariadna-05.png',
      'images/ariadna-06.png',
    ],
  },

  zaira: {
    id: 'zaira', name: 'Zaira', subtitle: 'the wisdom of the flesh', featured: true,
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    collection: 'Becoming',
    featuredImage: 'images/zaira-03.png',
    price: 167, fragile: true,
    dims: { w: 16, h: 21, d: 19 },
    weight: 0.96, productionCost: 14, hoursWorked: 7, packingEfficiency: 0.50,
    materials: 'Mixed — ceramic, acrylic paint, matte varnish',
    certificate: 'CH-CER-2026-008',
    description: `We tend to value rational thinking above all else. Yet art often draws its knowledge from somewhere else. Something stored in the body finds its way out.

You cannot create something meaningful by controlling every step of the process. You need to trust that you can know without knowing how you know: by listening rather than thinking, by paying attention to your gut feelings and to what your body tells you.

There is a fluid dialogue between what you imagine will happen, what actually happens, and what you choose to do with it. Mistakes can become beautiful gifts.

We know far more than we think we know. Not everything we understand has been acquired through books, podcasts or external knowledge. Some of it is already within us, stored in the body, waiting to find its way into consciousness.

Zaira moves guided by her gut feelings. I believe direction might come from somewhere deeper, more primitive: from the stomach, from the viscera, from that place where sensations live before they become emotions or words.

Zaira calls us back to the flesh, to the awareness of our mortality, to a more vivid way of being. She invites us to awaken a deep and humble wisdom.`,
    images: [
      'images/zaira-01.png',
      'images/zaira-02.png',
      'images/zaira-03.png',
      'images/zaira-04.png',
      'images/zaira-05.png',
      'images/zaira-06.png',
      'images/zaira-07.png',
      'images/zaira-08.png',
    ],
  },

  moonlight: {
    id: 'moonlight', name: 'Moonlight',
    category: [], status: 'available', wholesaleAvailable: true,
    collection: 'Becoming', featured: true,
    price: 97, fragile: true,
    dims: { w: 10.5, h: 17, d: 6.5 },
    year: 2026,
    weight: 0.35, packingEfficiency: 0,
    materials: 'Air-dry clay, acrylic painting, metallic details',
    certificate: 'CH-CER-2026-015',
    description: `Everything started with this piece: becoming an artist, becoming a sculptor, and allowing myself to let go, to free myself from expectations and simply create what I had in my mind, completely free.

There is an essential part of becoming that belongs to imagination and freedom. I've talked about inheritance, fears, looking deep within ourselves, and listening to our bodies. But there is something magical about life, about being human: our capacity for imagination.

We owe so much to it. Every great leap forward begins with the ability to imagine what does not yet exist. Every dream we choose to pursue starts somewhere in our imagination.

Dreaming, reaching beyond what seems possible, allowing ourselves to fly.

Moonlight is what I created while dreaming of my own next big step.`,
    images: [
      'images/moonlight-01.png',
      'images/moonlight-02.png',
      'images/moonlight-03.png',
    ],
  },

  juana: {
    id: 'juana', name: 'Guardian Juana', subtitle: 'feline strength',
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    price: 96, fragile: true,
    dims: { w: 12.5, h: 15, d: 3 },
    weight: 0.36, productionCost: 2, hoursWorked: 4, packingEfficiency: 0.30,
    materials: 'Ceramic and fabric',
    certificate: 'CH-CER-2023-001',
    description: `Sharp and alert. This piece celebrates the voracity to reach dreams and the determination to conquer what we desire. It is not softness; it is drive, energy, and power concentrated in every action.`,
    images: ['images/juana-01.png', 'images/juana-02.png', 'images/juana-03.png', 'images/juana-04.png'],
  },

  mara: {
    id: 'mara', name: 'Guardian Mara', subtitle: 'the power to nest, the power to fly',
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    price: 96, fragile: true,
    dims: { w: 13.5, h: 14, d: 4 },
    weight: 0.45, productionCost: 2, hoursWorked: 4, packingEfficiency: 0.30,
    materials: 'Ceramic and fabric',
    certificate: 'CH-CER-2024-001',
    description: `A symbol of balance between nesting and flying. The woman, embraced by the bird's wing, reminds us that we can put down roots, care for others, and create harmony without losing the freedom to spread our wings. A piece that invites stillness, care, and expansion.`,
    images: ['images/mara-01.png','images/mara-02.png','images/mara-03.png', 'images/mara-04.png'],
  },

  lunar: {
    id: 'lunar', name: 'Moon Guardian', subtitle: 'Movement of life and femininity', featured: true,
    category: ['guardians','ritual'], status: 'available', wholesaleAvailable: true,
    price: 139, fragile: true,
    dims: { w: 14.5, h: 17.5, d: 10 },
    weight: 0.58, productionCost: 6, hoursWorked: 4, packingEfficiency: 0.65,
    materials: 'Ceramic',
    certificate: 'CH-CER-2025-001',
    collection: 'Ritual Collection',
    description: `This piece celebrates the essence of the feminine in all its complexity. The Lunar Guardian honors the shifting nature of femininity. The torso, resting on a surface reminiscent of the sea's texture, connects us to nature — its flow and the constant movement of life.

The Lunar Guardian reminds us that we are not linear: our power moves, changes, and transforms.

**It includes two interchangeable heads**, each carrying its own symbolic power.

Ritual: Includes a guided exercise to help reconnect with your femenine inner cycles and prepare for moments of introspection and strength.`,
    images: [
      'images/lunar-01.png',
      'images/lunar-02.png',
      'images/lunar-03.png',
      'images/lunar-04.png',
      'images/lunar-05.png',
    ],
  },

  marina: {
    id: 'marina', name: 'Guardian Marina', subtitle: 'Facing challenges, fears and the weaker parts of oneself',
    category: ['guardians','ritual'], status: 'available', wholesaleAvailable: true, featured: true,
    price: 85, fragile: true,
    dims: { w: 15, h: 19, d: 12.5 },
    weight: 1.0, productionCost: 10, hoursWorked: 3, packingEfficiency: 0.20,
    materials: 'Ceramic, glass and fabric',
    certificate: 'CH-CER-2025-004',
    collection: 'Becoming',
    description: `Marina inhabits the deep waters, where calm and storm coexist.

Through her textures — waves, peaks and currents — she evokes the strength of what moves beneath the surface, what remains unseen. Her blue stone becomes a beacon, guarding the mysteries of emotional flow and inviting us to dive into the unknown without fear.

We are infinite in our complexity. We will never fully know another person, not even ourselves. There is always something beneath the surface, something still unfolding, something that escapes our understanding.

Marina is at peace with this endless depth. She does not seek to unravel every mystery or reach a final understanding of herself. She embraces the unknown within her own being.`,
    images: ['images/marina-01.png', 'images/marina-02.png', 'images/marina-03.png', 'images/marina-04.png'],
  },

  salamanca: {
    id: 'salamanca', name: 'Guardian Salamanca', subtitle: 'Leaving behind inherited mandates',
    category: ['guardians','ritual'], status: 'available', wholesaleAvailable: true, featured: true,
    price: 89, fragile: true,
    dims: { w: 16, h: 18.5, d: 13 },
    weight: 1.0, productionCost: 10, hoursWorked: 3, packingEfficiency: 0.20,
    materials: 'Ceramic, metal and fabric',
    certificate: 'CH-CER-2025-005',
    collection: 'Becoming',
    description: `Salamanca carries an earthy, warm presence, offering a sense of rootedness and shelter. She represents the ancestral: her textures evoke caves, our origins, the inherited and the ancient.

Her companion, the Threshold Guardian, allows us to leave the cave, guides us across its boundaries and builds a bridge towards the new.

Together, they guard the portals of change, inviting us to transform without losing our connection to what came before us.

Salamanca explores the delicate relationship between belonging and becoming: how we can move beyond the worlds we inherited without severing the roots that connect us to them.`,
    images: ['images/salamanca-01.png', 'images/salamanca-02.png', 'images/salamanca-03.png', 'images/salamanca-04.png'],
  },

  trina: {
    id: 'trina', name: 'Guardian Trina', subtitle: 'To find healing oportunities in what hurts',
    category: ['guardians','ritual'], status: 'available', wholesaleAvailable: true, featured: true,
    price: 89, fragile: true,
    dims: { w: 10, h: 15, d: 10 },
    weight: 0.56, productionCost: 6, hoursWorked: 3, packingEfficiency: 0.20,
    materials: 'Ceramic and fabric',
    certificate: 'CH-CER-2025-003',
    collection: 'Becoming',
    description: `Trina comes from the Latin *trinus*, meaning "triple". She embodies the idea of wholeness through threefold dimensions of existence: body, mind and spirit; past, present and future; birth, life and death.

Trina speaks of the integration of our different temporalities and dimensions. She reminds us that identity is not a photograph, but a continuous construction.

We are shaped by our past, but also by the ways in which we interpret it. We are what we are experiencing now, as well as the possibilities that have yet to exist.

We are not fixed beings. We are constantly becoming.`,
    images: ['images/trina-01.png', 'images/trina-02.png', 'images/trina-03.png'],
  },

  amalia: {
    id: 'amalia', name: 'Guardian Amalia', subtitle: 'Awake your conscious messanger',
    category: ['guardians','ritual'], status: 'available', wholesaleAvailable: true, featured: true,
    price: 189, fragile: true,
    dims: { w: 13, h: 38, d: 13 },
    weight: 1.45, productionCost: 10, hoursWorked: 7, packingEfficiency: 0.30,
    materials: 'Ceramic',
    certificate: 'CH-CER-2024-004',
    collection: 'Becoming',
    description: `Amalia represents conscious serenity: the wisdom that emerges when we stop reacting and start observing.

Her face conveys temperance, balance and inner clarity. Every thoughtful action and response begins with self-knowledge: with cultivating an awareness of what truly matters to us and understanding the values that guide our lives.

I believe we can be fully present in the noise when we are equally capable of being fully present in silence.

Amalia explores the relationship between awareness and action, reminding us that knowing ourselves is not a passive pursuit, but an ongoing practice that shapes the way we move through the world.`,
    images: ['images/amalia-01.png','images/amalia-02.png','images/amalia-03.png'],
  },

  // ─── VIAJEROS ──────────────────────────────────────────────────

  traveler: {
    id: 'traveler', name: 'The Silent Traveler', subtitle: 'The ancient messenger',
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    price: 119, fragile: true,
    dims: { w: 18.5, h: 17.5, d: 16 },
    weight: 1.1, productionCost: 5, hoursWorked: 5, packingEfficiency: 0.45,
    materials: 'Ceramic and textile',
    certificate: 'CH-CER-2024-005',
    description: `The Silent Traveler does not journey alone; he moves in harmony with his companion, his steadfast support. Together, they traverse the world — their world. They seem to have stepped out of a mythological tale, with a touch of Spain perhaps present in the bull, an unconscious expression of cultural ties.

This piece was sketched while wandering through the Gibralfaro mountain in Málaga. The traveler carries with him something ancient, almost aboriginal, like the aesthetic of an ancient script, as though telling a story from a distant time.`,
    images: [
      'images/traveler-01.png',
      'images/traveler-02.png',
      'images/traveler-03.png',
      'images/traveler-04.png',
      'images/traveler-05.png',
    ],
  },

  gibran: {
    id: 'gibran', name: 'Traveler Gibran', subtitle: 'A fully present traveler',
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    price: 94, fragile: true,
    dims: { w: 15, h: 12, d: 6.5 },
    weight: 0.35, productionCost: 3, hoursWorked: 4, packingEfficiency: 0.20,
    materials: 'Ceramic',
    certificate: 'CH-CER-2025-002',
    description: `Nowadays it seems we live on autopilot: collecting destinations, photos, and experiences "for the feed," but often forgetting what truly matters. The deepest memories don't come from the places we visit, but from how we feel every step of the way, from shared laughter, unexpected wonder, and the connection with those who accompany us.

This piece is a reminder that the essential thing is not to accumulate places, but to live the present fully. Destinations fade, but emotions and shared moments remain.`,
    images: ['images/gibran-01.png', 'images/gibran-02.png', 'images/gibran-03.png', 'images/gibran-04.png'],
  },

  // ─── LÁMPARAS ──────────────────────────────────────────────────

  totem: {
    id: 'totem', name: 'Totem of Legacy', subtitle: 'Cycle of life', featured: true,
    category: ['functional'], status: 'available', wholesaleAvailable: true,
    price: 132, fragile: true,
    dims: { w: 13, h: 30, d: 9 },
    weight: 1.35, productionCost: 10, hoursWorked: 4, packingEfficiency: 0.20,
    materials: 'Ceramic',
    certificate: 'CH-CER-2024-002',
    description: `This piece speaks of the cycle of life. The figures could represent one person — youth and age — or two, reflecting how life is passed from one to another. It's a reminder that we don't completely leave when we go; we leave parts of ourselves in those we love, in those who love us, and in the things we build and leave behind.

Like a totem, it stands tall, carrying the weight of memories, of connections, of legacy. **Sold without lampshade.**`,
    images: ['images/totem-01.png','images/totem-02.png','images/totem-03.png'],
    video: 'images/totem.mp4',
  },

  // ─── MACETAS & JARS ────────────────────────────────────────────

  carnival: {
    id: 'carnival', name: 'Carnival Jar', subtitle: 'We are animals too',
    category: ['functional'], status: 'available', wholesaleAvailable: true,
    price: 178, fragile: true,
    dims: { w: 17, h: 21, d: 17 },
    weight: 1.6, productionCost: 10, hoursWorked: 8, packingEfficiency: 0.30,
    materials: 'Ceramic',
    certificate: 'CH-CER-2024-003',
    description: `One day, I was walking in the woods when I saw a tree with a name carved into it. I started thinking about the person who had done that, maybe trying to leave a mark, something to remember their visit by. Then I realized that our names don't really say much about who we are. They are just words our parents chose for us. So, what do we leave behind as we move through life? Is that what we are? A tree with a name carved into it? Maybe a bird we have fed? What do we do? What do we build? Aren't our actions and our choices a better way to show who we are? And yet, we don't really think about so many of the things we do. We don't always choose them for ourselves. We are given a name, we grow up following certain rules, and we learn to fit into the world around us. Most of the time, we don't stop to ask if that's really who we are. But when you start to see that the way society expects you to be is just something from the outside, something you have learned, you can start to see the animal you really are. And that animal part of us can bring out so many feelings and truths that we may have forgotten or never really known.`,
    images: ['images/rito-01.png','images/rito-02.png','images/rito-03.png','images/rito-04.png','images/rito-05.png','images/rito-06.png', 'images/rito-07.png', 'images/rito-08.png'],
  },

  // ─── WALL ART ──────────────────────────────────────────────────

  'candle-cat': {
    id: 'candle-cat', name: 'Cat Candle Holder Pink', subtitle: 'Wall art collection',
    category: ['wallart', 'ritual', 'functional'], status: 'available', wholesaleAvailable: true,
    price: 55, fragile: true,
    dims: { w: 14, h: 20, d: 7 },
    weight: 0.5, productionCost: 5, hoursWorked: 2, packingEfficiency: 0.85,
    materials: 'Ceramic',
    certificate: 'CH-CER-2026-004',
    description: `This piece belongs to the Wall Art collection and is designed with a delicate hanging pendant, allowing the candle holder to be displayed on the wall like a small personal temple of light. With a more pop and contemporary aesthetic, it features a playful yet elegant cat gaze that looks back at the viewer with charm and subtle sophistication. Its color palette blends lilacs, violets, and blues, creating a modern, dreamy presence that balances character and refinement.`,
    images: ['images/portavela-catpower-01.png', 'images/portavela-catpower-02.png'],
  },
  'candle-cat-blue': {
    id: 'candle-cat-blue', name: 'Cat Candle Holder Blue', subtitle: 'Wall art collection',
    category: ['wallart', 'ritual', 'functional'], status: 'available', wholesaleAvailable: true,
    price: 55, fragile: true,
    dims: { w: 14, h: 20, d: 7 },
    weight: 0.5, productionCost: 5, hoursWorked: 2, packingEfficiency: 0.85,
    materials: 'Ceramic',
    certificate: 'CH-CER-2026-004',
    description: `This piece belongs to the Wall Art collection and is designed with a delicate hanging pendant, allowing the candle holder to be displayed on the wall like a small personal temple of light. With a more pop and contemporary aesthetic, it features a playful yet elegant cat gaze that looks back at the viewer with charm and subtle sophistication. Its color palette blends lilacs, violets, and blues, creating a modern, dreamy presence that balances character and refinement.`,
    images: ['images/portavela-catpower-blue-01.png', 'images/portavela-catpower-blue-02.png', 'images/portavela-catpower-blue-03.png'],
  },
  'sun-face': {
    id: 'sun-face', name: 'Sun Vessel',
    category: ['functional'], status: 'available', wholesaleAvailable: true,
    price: 97, fragile: true,
    dims: { w: 10.5, h: 7, d: 10.5 },
    weight: 0.26, productionCost: 5, hoursWorked: 4, packingEfficiency: 0.25,
    materials: 'Ceramic',
    description: `Sun Vessel — a small but powerful character with a beautiful, creative, and unique ethnic-inspired design. Colorful, playful, and dreamy, this little piece can become whatever you want it to be. A quiet candle holder, a guardian for your keys, or simply a joyful object to bring personality to your space. What would you use it for? You choose.`,
    images: ['images/sun-face-01.png', 'images/sun-face-02.png','images/sun-face-03.mp4'],
  },
  'melt-face': {
    id: 'melt-face', name: 'Fire Ritual Vessel', subtitle: 'A Fire Ritual for moments of stillness, imagination and wonder.',
    category: ['functional','ritual'], status: 'available', wholesaleAvailable: true,
    price: 57, fragile: true,
    dims: { w: 14, h: 9, d: 11 },
    weight: 0.6, productionCost: 5, hoursWorked: 3, packingEfficiency: 0.25,
    materials: 'Ceramic',
    description: `The circumference of the glass is 9 cm, the nose makes the diameter a little larger. There is something ancient about watching fire. The movement of the flame. The light it casts across a room. The smoke slowly disappearing into the air.<br/> For a few moments, there is nothing to solve. Nothing to achieve. Nothing to understand. Just watch. Let your mind wander wherever it wants to go. Sometimes, when we stop looking for answers, unexpected things find their way in. This piece was created as an invitation to make a pause. What emerge can make a calm, a sense of self-respect and creative-self emerge and grow in you.`,
    images: ['images/melt-face-01.png', 'images/melt-face-02.png', 'images/melt-face-03.mp4'],
  },

  'melt-fishing': {
    id: 'melt-fishing', name: 'Fire Ritual Vessel', subtitle: 'A Fire Ritual for moments of stillness, imagination and wonder.',
    category: ['functional','ritual'], status: 'sold', wholesaleAvailable: true,
    price: 57, fragile: true,
    dims: { w: 8, h: 11, d: 7 },
    weight: 0.2, productionCost: 4, hoursWorked: 3, packingEfficiency: 0.25,
    materials: 'Ceramic',
    description: `Vessel height is 7,5 cm (excluding character on top).There is something ancient about watching fire. The movement of the flame. The light it casts across a room. The smoke slowly disappearing into the air.<br/> For a few moments, there is nothing to solve. Nothing to achieve. Nothing to understand. Just watch. Let your mind wander wherever it wants to go. Sometimes, when we stop looking for answers, unexpected things find their way in. This piece was created as an invitation to make a pause. What emerge can make a calm, a sense of self-respect and creative-self emerge and grow in you.`,
    images: ['images/melt-fishing-01.png', 'images/melt-fishing-02.png', 'images/melt-fishing-03.png', 'images/melt-fishing-04.png','images/melt-fishing.mp4'],
  },

  'candle-freckles': {
    id: 'candle-freckles', name: 'Malva Freckles Candle Holder', subtitle: 'Wall art collection',
    category: ['wallart', 'functional'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 14, h: 20, d: 7 },
    weight: 0.5, productionCost: 5, hoursWorked: 1.5, packingEfficiency: 0.85,
    materials: 'Ceramic',
    certificate: 'CH-CER-2026-003',
    description: `This piece belongs to the Wall Art collection and is designed with a delicate hanging pendant, allowing the candle holder to be displayed on the wall like a small personal temple of light. In soft violet-grey tones with white and earthy speckled details, it carries a refined and sophisticated presence.`,
    images: ['images/portavela-malva-01.png','images/portavela-malva-02.png'],
  },

  'melted-colors': {
    id: 'melted-colors', name: 'Melted Colors Candle Holder', subtitle: 'Wall art collection',
    category: ['wallart', 'functional'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 14, h: 20, d: 7 },
    weight: 0.5, productionCost: 5, hoursWorked: 2.3, packingEfficiency: 0.85,
    materials: 'Ceramic',
    description: `This piece belongs to the Wall Art collection and is designed with a delicate metal mexican heart. It includes a hall to add a string, allowing the candle holder to be displayed on the wall like a small personal temple of light.`,
    images: ['images/altarmeltedcolors-01.png'],
  },

  gaze: {
    id: 'gaze', name: 'The Gaze', subtitle: 'Wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 14.5, h: 40, d: 1.5 },        // fully extended
    dimsCompact: { w: 14.5, h: 11.5, d: 1.5 }, // central figure (used for shipping)
    flatPackable: true,
    weight: 0.5, productionCost: 4, hoursWorked: 1.5, packingEfficiency: 0.85,
    materials: 'Ceramic, acrylic painting, matte varnish',
    certificate: 'CH-CER-2026-002',
    description: `This piece captures a luminous gaze emerging from a deep, night-blue face, surrounded by golden petals. The eyes are alert and alive, as if quietly tracing every detail of the world around them. It speaks of a perception that goes beyond seeing.`,
    images: ['images/justhere-01.png','images/justhere-02.png','images/justhere-03.png'],
  },

  heartandfox: {
    id: 'heartandfox', name: 'Heart & Fox', subtitle: 'Wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 14, h: 40, d: 1.5 },          // fully extended
    dimsCompact: { w: 14, h: 14, d: 1.5 },    // central figure (used for shipping)
    flatPackable: true,
    weight: 0.5, productionCost: 4, hoursWorked: 1.5, packingEfficiency: 0.85,
    materials: 'Ceramic, acrylic painting, matte varnish, textile details.',
    certificate: 'CH-CER-2026-001',
    description: `This colorful piece is part of the Wall Art Collection. An introspective fox with a touch of Mexican soul — elegant, thoughtful, and festive, just as every home should be.`,
    images: ['images/heartandfox-01.png','images/heartandfox-02.png','images/heartandfox-03.png','images/heartandfox-04.png'],
  },

  'snake-heart-flam-1': {
    id: 'snake-heart-flam-1', name: 'Snake Heart Flam 1', subtitle: 'Wall art collection',
    category: ['wallart'], status: 'sold', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 19, h: 36, d: 2 },
    dimsCompact: { w: 19, h: 15, d: 2 },    // central figure (used for shipping)
    weight: 0.5, packingEfficiency: 0.25,
    productionCost: 4, hoursWorked: 1.7,
    materials: 'Ceramic, bright glaze, underglazes, textile and metal details',
    certificate: 'CH-CER-2026-012',
    description: `A vivid wall piece combining the symbolic force of the snake with the warmth of the heart and the energy of flame. Part of the Wall Art collection.`,
    images: [
      'images/snakeheartflam-01.png','images/snakeheartflam-02.png',
    ],
  },

  'mediterranean-autumn-01': {
    id: 'mediterranean-autumn-01', name: 'Mediterranean Autumn Bronze', subtitle: 'Somewhere in Greece',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 49, fragile: true,
    dims: { w: 19, h: 36, d: 2 },
    dimsCompact: { w: 19, h: 15, d: 2 },
    weight: 0.5, productionCost: 2.5, hoursWorked: 2, packingEfficiency: 0.25,
    materials: 'Ceramic, bright glaze, underglazes, textile.',
    collection: 'Somewhere in Greece',
    certificate: 'CH-CER-2026-016',
    description: `A vibrant mural that blends Mediterranean aesthetics with autumnal colors, offering elegance and warmth. It is part of the "Somewhere in Greece" collection.`,
    images: [
      'images/mediterranean-autumn-snake-01.png',
      'images/mediterranean-autumn-snake-02.png',
      'images/mediterranean-autumn-snake-03.png',
      'images/mediterranean-autumn-snake-04.png',
      'images/mediterranean-autumn-snake-05.png',
      'images/mediterranean-autumn-snake-06.png',
    ],
  },

  'mediterranean-autumn-02': {
    id: 'mediterranean-autumn-02', name: 'Mediterranean Autumn Deep Blue', subtitle: 'Somewhere in Greece',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 49, fragile: true,
    dims: { w: 19, h: 36, d: 2 },
    dimsCompact: { w: 19, h: 15, d: 2 },
    weight: 0.5, productionCost: 2.5, hoursWorked: 2, packingEfficiency: 0.25,
    materials: 'Ceramic, bright glaze, underglazes, textile.',
    collection: 'Somewhere in Greece',
    certificate: 'CH-CER-2026-017',
    description: `A vibrant mural that blends Mediterranean aesthetics with autumnal colors, offering elegance and warmth. It is part of the "Somewhere in Greece" collection.`,
    images: [
      'images/mediterranean-autumn-01.png',
      'images/mediterranean-autumn-02.png',
      'images/mediterranean-autumn-03.png',
      'images/mediterranean-autumn-04.png',
      'images/mediterranean-autumn-05.png',
      'images/mediterranean-autumn-06.png',
    ],
  },

  'bright-star-1': {
    id: 'bright-star-1', name: 'Bright Star 1', subtitle: 'Wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 23, h: 40, d: 1.5 },
    dimsCompact: { w: 19, h: 19, d: 1.5 },    // central figure (used for shipping)
    weight: 0.5, packingEfficiency: 0.85, flatPackable: true,
    productionCost: 4, hoursWorked: 2,
    materials: 'Ceramic, bright glaze, underglazes and textile details',
    certificate: 'CH-CER-2026-011',
    description: `A luminous wall piece from the Wall Art collection. Bright glazes and textile details create a piece that catches light and holds attention.`,
    images: [
      'images/brightstar-01.png','images/brightstar-02.png',
    ],
  },

  'open-wings': {
    id: 'open-wings', name: 'Open wings', subtitle: 'Wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 19, h: 35, d: 3 },
    dimsCompact: { w: 19, h: 19, d: 2 },
    flatPackable: true,
    weight: 0.5, productionCost: 3, hoursWorked: 4, packingEfficiency: 0.85,
    materials: 'Ceramic, glazes, acrylic painting and textile details',
    certificate: 'CH-CER-2026-014',
    description: `A little burst of colour, movement and texture. ✨

This new wall piece brings together a vibrant palette of pinks, purples and blues, golden details and textile elements, with a bird spreading its wings at its centre.

The background is crafted in textured clay with grog (chamotte), contrasting with the smooth, carefully shaped clay of the bird. A combination of materials and finishes that gives the piece its own character.

Inspired by the richness of Mexican aesthetics, this piece balances bold colours and expressive details with an elegant, sophisticated presence.`,
    images: [
      'images/openWings-01.png',
      'images/openWings-02.png',
      'images/openWings-03.png',
      'images/openWings-04.png',
      'images/openWings-05.png',
    ],
  },

  // ─── CUADROS ───────────────────────────────────────────────────

  thewalk: {
    id: 'thewalk', name: 'Montains', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 79, fragile: false,
    dims: { w: 20, h: 20, d: 1.5 },
    weight: 0.3, productionCost: 3, hoursWorked: 4, framed: 'unframed', flatPackable: true,
    materials: 'Mixed media on canvas',
    certificate: 'CH-PAINT-2026-002',
    collection: 'The Trip',
    images: ['images/small-painting-thewalk-01.png','images/small-painting-thewalk-02.png','images/small-painting-thewalk-03.png','images/small-painting-thewalk-04.png','images/small-painting-thewalk-05.png','images/small-painting-thewalk-06.png'],
  },
  seaandforest: {
    id: 'seaandforest', name: 'Sea and forest', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 79, fragile: false,
    dims: { w: 20, h: 20, d: 1.5 },
    weight: 0.3, productionCost: 3, hoursWorked: 4, framed: 'unframed', flatPackable: true,
    materials: 'Mixed media on canvas',
    certificate: 'CH-PAINT-2026-003',
    collection: 'The Trip',
    images: ['images/small-painting-seeandforest-01.png','images/small-painting-seeandforest-02.png','images/small-painting-seeandforest-03.png','images/small-painting-seeandforest-04.png','images/small-painting-seeandforest-05.png','images/small-painting-seeandforest-06.png'],
  },

  mistify: {
    id: 'mistify', name: 'Mistify', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 79, fragile: false,
    dims: { w: 20, h: 20, d: 1.5 },
    weight: 0.3, productionCost: 3, hoursWorked: 4, framed: 'unframed', flatPackable: true,
    materials: 'Mixed media on canvas',
    certificate: 'CH-PAINT-2026-001',
    collection: 'The Trip',
    images: ['images/small-painting-mistify-01.png','images/small-painting-mistify-02.png','images/small-painting-mistify-03.png','images/small-painting-mistify-04.png'],
  },

  bird: {
    id: 'bird', name: 'Bird',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 56, fragile: false,
    dims: { w: 20, h: 20, d: 1.5 },
    weight: 0.3, productionCost: 1, hoursWorked: 1.5, framed: 'unframed', flatPackable: true,
    materials: 'Acrylic on canvas',
    certificate: 'CH-PAINT-2023-002',
    images: ['images/small-painting-bird-01.png','images/small-painting-bird-02.png'],
  },

  wait: {
    id: 'wait', name: 'Wait for me', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 302, fragile: false,
    dims: { w: 35, h: 35, d: 0.4 },
    dimsFramed: { w: 41.5, h: 41.5, d: 1.5 },
    weight: 1.2, productionCost: 12, hoursWorked: 2, framed: 'framed', flatPackable: true,
    materials: 'Acrylic on wood',
    certificate: 'CH-PAINT-2024-002',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/wait-01.png', 'images/wait-02.png', 'images/wait-03.png', 'images/wait-04.png','images/wait-05.png'],
  },

  marea: {
    id: 'marea', name: 'Marea', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 329, fragile: false,
    dims: { w: 35, h: 35, d: 0.4 },
    dimsFramed: { w: 41.5, h: 41.5, d: 1.5 },
    weight: 0.7, productionCost: 12, hoursWorked: 8, framed: 'framed', flatPackable: true,
    materials: 'Acrylic on wood',
    collection: 'Broken wave',
    certificate: 'CH-PAINT-2020-001',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/marea-01.png','images/marea-02.png','images/marea-03.png','images/pivot-06.png'],
  },

  pivot: {
    id: 'pivot', name: 'Pivot', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 329,fragile: false,
    dims: { w: 35, h: 35, d: 0.4 },
    dimsFramed: { w: 41.5, h: 41.5, d: 1.5 },
    weight: 0.7, productionCost: 6, hoursWorked: 8, framed: 'framed', flatPackable: true,
    materials: 'Acrylic on wood',
    collection: 'Broken wave',
    certificate: 'CH-PAINT-2021-001',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/pivot-01.png','images/pivot-02.png','images/pivot-03.png','images/pivot-06.png'],
  },

  whispers: {
    id: 'whispers', name: 'Whispers of the Deep', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 290, fragile: false,
    dims: { w: 60, h: 40, d: 0.3 },
    weight: 0.7, productionCost: 4, hoursWorked: 9, framed: 'stretched canvas', flatPackable: true,
    materials: 'Acrylic on canvas',
    collection: 'Broken wave',
    certificate: 'CH-PAINT-2023-001',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/whispers-01.png'],
  },

  horizons: {
    id: 'horizons', name: 'Inner Horizons', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 359, fragile: false,
    dims: { w: 60, h: 40, d: 0.3 },
    weight: 1.25, productionCost: 4, hoursWorked: 11, framed: 'unframed', flatPackable: true,
    materials: 'Acrylic on canvas',
    collection: 'Broken wave',
    certificate: 'CH-PAINT-2024-001',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/horizons-01.png','images/horizons-02.png','images/horizons-05.png'],
  },

  encuentro: {
    id: 'encuentro', name: 'Encuentros', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 309, fragile: false,
    dims: { w: 60, h: 40, d: 0.3 },
    dimsFramed: { w: 71.5, h: 51.5, d: 2.3 },
    weight: 2.3, productionCost: 4, hoursWorked: 11, framed: 'framed', flatPackable: true,
    materials: 'Acrylic on canvas',
    certificate: 'CH-PAINT-2020-002',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/encuentros-01.png','images/encuentros-02.png','images/encuentros-03.png'],
  },

  confluence: {
    id: 'confluence', name: 'Confluence', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 410, fragile: false,
    dims: { w: 90, h: 60, d: 0.1 },
    weight: 0.8, productionCost: 8, hoursWorked: 13, framed: 'stretched canvas',
    materials: 'Acrylic on canvas',
    collection: 'Broken wave',
    certificate: 'CH-PAINT-2022-002',
    shippingNote: 'Shipping to Europe and beyond: quote on request for non-Inpost destinations.',
    images: ['images/confluence-01.png','images/confluence-02.png','images/confluence-03.png'],
  },

  dreams: {
    id: 'dreams', name: 'Dreams Echo', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 75, fragile: false,
    dims: { w: 40, h: 40, d: 1.5 },
    weight: 0.43, productionCost: 3, hoursWorked: 2, framed: 'stretched canvas',
    materials: 'Acrylic on canvas',
    certificate: 'CH-PAINT-2022-001',
    inpostOnly: true,
    images: ['images/dreams-01.png','images/dreams-02.png','images/dreams-03.png','images/dreams-04.png','images/dreams-05.png'],
  },

  // ─── DIBUJOS ───────────────────────────────────────────────────

  'floral-dream-1': {
    id: 'floral-dream-1', name: 'Floral Dream 1', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 198, fragile: false,
    dims: { w: 20, h: 27.5, d: 0 }, gsm: 180,
    dimsFramed: { w: 30, h: 40, d: 0 },
    weight: 0.6, productionCost: 6, hoursWorked: 4.5, framed: 'framed', flatPackable: true,
    materials: 'Pencil and ink on paper 180 gsm',
    certificate: 'CH-DRAW-2020-001',
    collection: 'Connected',
    images: ['images/dibujo-06.png'],
  },

  'floral-dream-2': {
    id: 'floral-dream-2', name: 'Floral Dream 2', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 154, fragile: false,
    dims: { w: 20, h: 27.5, d: 0 }, gsm: 180,
    dimsFramed: { w: 30, h: 40, d: 0 },
    weight: 0.6, productionCost: 6, hoursWorked: 3.5, framed: 'framed', flatPackable: true,
    materials: 'Pencil and ink on paper 180 gsm',
    certificate: 'CH-DRAW-2020-003',
    collection: 'Connected',
    images: ['images/dibujo-07.png'],
  },

  master: {
    id: 'master', name: 'Master', featured: true,
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 98, fragile: false,
    dims: { w: 21, h: 14, d: 0 }, gsm: 80,
    dimsFramed: { w: 30.5, h: 22, d: 1.4 },
    weight: 0.5, productionCost: 4, hoursWorked: 3, framed: 'framed', flatPackable: true,
    materials: 'Pencil and ink on paper 80 gsm',
    certificate: 'CH-DRAW-2020-002',
    collection: 'Connected',
    images: ['images/dibujo-02.png'],
  },

  // ─── NUEVOS ────────────────────────────────────────────────────

  newman: {
    id: 'newman', name: 'Fool of Me', subtitle: 'guardian of inner space', featured: true,
    category: ['guardians'], status: 'available', wholesaleAvailable: true,
    collection: 'Becoming',
    price: 146, fragile: true,
    dims: { w: 16, h: 35, d: 18 },
    weight: 3.0, productionCost: 10, hoursWorked: 7, packingEfficiency: 0,
    materials: 'Ceramic, textile, acrylic details, semi-matte varnish',
    certificate: 'CH-CER-2026-007',
    description: `Fool of Me plays with the expression "full of me", turning it into a reflection on the absurdity of denying parts of ourselves in order to conform to an imposed identity.

I have been representing human aspects through feminine figures. As a woman, I have always felt that the female body carries a secret, a hidden message waiting to be revealed. Yet the meanings we attach to gender are not inherent or fixed; they are constructed and passed down through culture.

Gender becomes part of our experience of being and becoming. We are full of different attributes, yet some have been denied, discouraged or taken away from us according to the identities we are expected to inhabit.

I began this piece thinking about a man who breaks through those boundaries. It made sense to focus on masculinity because femininity has historically been diminished, and women have often been encouraged to adopt traditionally masculine attributes in order to gain recognition and validation.

Men, on the other hand, have often been taught to reject or erase anything perceived as feminine within themselves.

It is a painful contradiction, because the qualities labeled as feminine are neither lesser nor exclusive to women. They are profoundly human: sensitivity, vulnerability, tenderness, receptivity and emotional depth.

Fool of Me explores the pain carried by men who have learned to deny these dimensions of themselves, and the possibility of becoming more whole by reclaiming what was never theirs to lose.

Perhaps the real foolishness lies not in embracing all that we are, but in spending a lifetime rejecting parts of ourselves.`,
    images: [
      'images/newman-01.png','images/newman-02.png','images/newman-03.png',
      'images/newman-04.png','images/newman-05.png','images/newman-06.png',
      'images/newman-07.png',
    ],
  },

  wounded: {
    id: 'wounded', name: 'Wound', subtitle: 'Work in progress', featured: true,
    category: [], status: 'unavailable', wholesaleAvailable: false,
    collection: 'Unveil',
    materials: 'Ceramic',
    description: `This work is still a work in progress. It has been very difficult to create; the process of bringing it to life has been quite tumultuous.

I started with an image I had created to express how I felt after losing my father: incomplete, as if I had a huge void inside me.

Something strange happened when I realized that I had been avoiding saying goodbye to him, accepting that he was gone, and had been absent for the last 28 years. I was filled with resentment for the life I never got to have, for never knowing what life with him might have been like, and for knowing that I would never truly get to know him.

Through this process, I decided to create this work. And in doing so, I brought to light not only the "void" itself, but also something I was actually letting go of as I came to understand that mourning his loss meant saying goodbye: that bird on my shoulder. Perhaps the void was a nest all along.

I have often wondered whether painful experiences are good or bad. I suppose the answer is that you can grow through pain, if you're lucky and circumstances allow it, but above all, if you have the strength to grow where it hurts.

Don't let what couldn't be, or what can no longer be, blind you to what can be.`,
    images: ['images/wonded-01.jpg', 'images/wonded-02.MOV'],
  },

  bright: {
    id: 'bright', name: 'bright', featured: true,
    category: [], status: 'unavailable', wholesaleAvailable: false,
    collection: 'Unveil',
    description: `After creating *Catch My Breath*, I began thinking about the concept of lack, in the Lacanian sense, as a starting point for my next body of work.

I felt a deep ambivalence towards it: sadness and gratitude.

There is something profoundly unsettling about lack. It is difficult to name, immense, almost infinite. Perhaps that is precisely what makes it so distressing: the feeling that there is something missing that we cannot quite grasp, let alone fill.

But I was also thinking about conversations I had had, and one thought in particular stayed with me. My brother once told me: *"Limits give us shape. For anything to exist, it needs boundaries."*

We are not who we are despite our limits. In a way, we are who we are because of them.

This made me feel grateful — not only for the boundaries that allow me to exist, but also for those that give shape to the people I love. They would not be who they are without their limitations, without the things they cannot give, perhaps even the things they cannot give themselves. Their shortcomings, their absences, their impossibilities are also part of what makes them unique.

I began to think that love requires us to be imperfect. To love someone is also to love what they cannot give us, what remains unresolved, what will never be complete. It means embracing the other without expecting them to fill every absence.

And then an image emerged: lack as a beautiful gesture. Not simply an absence or a wound, but something that gives us shape, something that makes us unmistakably ourselves.

A particular kind of brightness.`,
    images: ['images/bright-01.png', 'images/bright-02.png'],
  },

  'catch-my-breath': {
    id: 'catch-my-breath', name: 'Catch my breath', featured: true,
    category: [], status: 'unavailable', wholesaleAvailable: false,
    collection: 'Unveil',
    materials: 'Ceramic and textile on wood canvas',
    dims: { w: 82, h: 65, d: 0 },
    price: 678,
    year: 2026,
    description: `This piece opened up so much in me. It was a hallway leading me into a very deep, difficult room within myself. It felt like tearing away a veil that had kept me from reaching it.

I felt as though the world found endless ways to distract me. We need to function, to get things done. The world offers us entertainment, things to buy, things to keep us busy. If you really don't want to look inside yourself, it's so easy to avoid it.

But then I collapsed.

I just needed to express what it felt like to be there: full of nothing, full of distractions, full of everything that wasn't me. It also felt so hard to simply be myself.

But after this catharsis, I was able to see one of my deepest fears and greatest sources of pain. I'm so grateful I allowed myself to come out of that place and finally catch my breath.`,
    images: [
      'images/catch-my-breath-01.png',
      'images/catch-my-breath-02.png',
      'images/catch-my-breath-03.png',
      'images/catch-my-breath-04.png',
      'images/catch-my-breath-05.png',
    ],
    video: 'images/consumer-03.mov',
  },


  'night-owl': {
    id: 'night-owl', name: 'Night Owl', subtitle: 'wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 48, fragile: true,
    dims: { w: 19, h: 31, d: 3 },
    dimsCompact: { w: 19, h: 19, d: 3 },
    weight: 0.5, packingEfficiency: 0.85, flatPackable: true,
    productionCost: 2, hoursWorked: 2.2,
    wholesaleAvailable: true,
    materials: 'Ceramic, bright glaze, underglazes and textile details',
    certificate: 'CH-CER-2026-009',
    images: ['images/nightOwl-01.png', 'images/nightOwl-02.png', 'images/nightOwl-03.png', 'images/nightOwl-04.png'],
  },

  'the-eye': {
    id: 'the-eye', name: 'The Eye', subtitle: 'wall art collection',
    category: ['wallart'], status: 'available', wholesaleAvailable: true, wholesaleAvailable: true,
    price: 53, fragile: true,
    dims: { w: 19, h: 19, d: 1.5 },
    weight: 0.5, packingEfficiency: 0.85, flatPackable: true,
    productionCost: 2, hoursWorked: 2,
    wholesaleAvailable: true,
    materials: 'Ceramic, bright glaze, underglazes, metal details',
    certificate: 'CH-CER-2026-010',
    images: ['images/eye-01.png', 'images/eye-02.png', 'images/eye-03.png', 'images/eye-04.png', 'images/eye-05.png'],
  },

  'night-forest': {
    id: 'night-forest', name: 'Night Forest',
    category: ['wallart'], status: 'available', wholesaleAvailable: true,
    price: 78, fragile: false, productionCost: 6,
    dims: { w: 28.5, h: 20, d: 0 },
    weight: 0.8,
    framed: 'framed',
    materials: 'Acrylic on cardboard',
    images: ['images/NightForest-01.png', 'images/NightForest-02.png', 'images/NightForest-03.png'],
  },

  // ─── VENDIDO ───────────────────────────────────────────────────


  breathingdeeply: {
    id: 'breathingdeeply', name: 'Breathing Deeply Jar', subtitle: 'Silence is part of music',
    category: ['functional'], status: 'sold', wholesaleAvailable: true,
    price: 78, fragile: true, productionCost: 10, hoursWorked: 5,
    dims: null,
    weight: null,
    materials: 'Ceramic',
    certificate: 'CH-CER-2026-005',
    description: `There is something paradoxically beautiful in the way we connect with others and with the world around us when we allow ourselves to disconnect from the symbolic universe we have built as humans. Beyond the structures of civilization lies a reality that is not separate from us but makes everything else possible: rich, silent, alive. Silence is part of music. This shaman invites us to pause — perhaps to disconnect, or perhaps to finally connect. We are more than humans, we are animals. Breath.

For indoor use only.`,
    images: [
      'images/breathingdeeply-01.png','images/breathingdeeply-02.png',
      'images/breathingdeeply-03.png','images/breathingdeeply-04.png',
      'images/breathingdeeply-05.png',
    ],
  },

  amazona: {
    id: 'amazona', name: 'Amazona', subtitle: 'cosmic feminine mystery',
    category: ['functional'], status: 'sold',  wholesaleAvailable: true,
    price: 167, fragile: true,
    dims: { w: 18, h: 15.5, d: 18 },
    weight: 1.28, productionCost: 10, hoursWorked: 6,
    materials: 'Ceramic',
    certificate: 'CH-CER-2024-006',
    description: `She embodies the feminine with grace, with power, carrying an ancient energy that feels almost otherworldly. Amazona is a creature from another planet, for the feminine has been so long disqualified in this one that when it rises within us, it feels like a hidden, distant, precious force. Surrounded by petals, she watches us, studies us, and invites us to question the feminine — what it means, what it hides, and what it holds. She is both the question and the answer, a cosmic reminder of the strength and beauty that lie within the feminine mystery.`,
    images: ['images/amazona-01.png','images/amazona-02.png','images/amazona-03.png','images/amazona-04.png'],
  },

};

const PRICE_OVERRIDES = {
  ariadna: 126,
  zaira: 142,
  traveler: 116,
  lunar: 128,
  amalia: 138,
  bird: 58,
  thewalk: 103,
  seaandforest: 89,
  mistify: 103,
  juana: 96,
  mara: 96,
  'open-wings': 72,
  moonlight: 97,
  'mediterranean-autumn-01': 49,
  'mediterranean-autumn-02': 49,
  'melted-colors': 48,
  'night-owl': 42,
  'night-forest': 75,
  gaze: 42,
  'sun-face': 106,
  dreams: 86,
  master: 98,
  'floral-dream-2': 154,
  'floral-dream-1': 198,
};

Object.values(PRODUCTS).forEach(product => {
  if (product.price != null) {
    product.price -= 10;
    if (product.id === 'juana' || product.id === 'mara') product.price -= 10;
    if (PRICE_OVERRIDES[product.id] != null) product.price = PRICE_OVERRIDES[product.id];
  }
  product.featured ??= false;
  product.featuredImage ??= null;
  if (product.year == null && product.certificate) {
    const certificateYear = product.certificate.match(/-(\d{4})-/)?.[1];
    if (certificateYear) product.year = Number(certificateYear);
  }
});

const PRODUCT_ORDER = [
  'thewalk','bird','mistify',
  'candle-cat','candle-cat-blue','candle-freckles','gaze','heartandfox',
  'ariadna','zaira','moonlight','juana','mara','lunar','marina','salamanca','trina','amalia',
  'carnival','traveler','gibran','totem',
  'wait','marea','pivot','whispers','horizons','encuentro','confluence','dreams',
  'newman','snake-heart-flam-1','night-owl','the-eye','bright-star-1','floral-dream-1','floral-dream-2','master','breathingdeeply','amazona',
];

// ── Dynamic sort order ──────────────────────────────────────────
// Sculptures (3D pieces) first, then paintings/drawings (2D pieces).
// Within each group, sorted by price ascending (cheapest first).

const PAINTING_CATEGORIES = ['cuadros', 'dibujo'];

function isPainting(product) {
  return /^CH-(PAINT|DRAW)-/.test(product.certificate || '') ||
    (product.category || []).some(c => PAINTING_CATEGORIES.includes(c));
}

function formatProductPrice(price) {
  const roundedPrice = Math.round(price * 100) / 100;
  return Number.isInteger(roundedPrice) ? String(roundedPrice) : roundedPrice.toFixed(2);
}

function getCartSubtotalCents(products) {
  return products.reduce((sum, product) => sum + Math.round(product.price * 100), 0);
}

function getProductPriceMarkup(product, regularPriceClass = '') {
  if (product.price == null) return '';

  const classAttribute = regularPriceClass ? ` class="${regularPriceClass}"` : '';
  return `<strong${classAttribute}>€${formatProductPrice(product.price)}</strong>`;
}

function getSortedProductOrder() {
  const ids = Object.keys(PRODUCTS).filter(id => PRODUCTS[id].status === 'available');

  const sculptures = ids.filter(id => !isPainting(PRODUCTS[id]));
  const paintings  = ids.filter(id => isPainting(PRODUCTS[id]));

  const byPrice = (a, b) => {
    const pa = PRODUCTS[a].price ?? 0;
    const pb = PRODUCTS[b].price ?? 0;
    return pa - pb;
  };

  sculptures.sort(byPrice);
  paintings.sort(byPrice);

  const soldIds = Object.keys(PRODUCTS).filter(id => PRODUCTS[id].status === 'sold');

  return [...sculptures, ...paintings, ...soldIds];
}

if (typeof module !== 'undefined') {
  module.exports = {
    PRODUCTS,
    getCartSubtotalCents,
  };
}