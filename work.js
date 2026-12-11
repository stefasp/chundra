(() => {
  const collectionsContainer = document.getElementById('work-collections');
  if (!collectionsContainer) return;

  const collections = [
    {
      title: 'Unveil',
      anchorId: 'collection-unveil',
      productRows: [['catch-my-breath', 'wounded', 'bright']],
      paragraphs: [
        "The world finds countless ways to distract us, offering entertainment, things to buy, things to keep us busy. If you truly don't want to look inward, it's easy to avoid. But the price is very high.",
        'If you uncover your weaknesses, your limitations, your frustrations, every negative feeling you try to avoid, you will face a great storm, but it will pass, and that burden will lighten. You will change, life will feel different.',
      ],
    },
    {
      title: 'Broken wave',
      productRows: [['marea', 'pivot'], ['horizons', 'whispers', 'confluence']],
      paragraphs: [
        'In this series of five acrylic paintings, I explored organic shapes, colour relationships and the textures created by moving paint across the surface. Using brushes, palette knives and even my fingers, I pushed and dragged the acrylic, allowing its traces to become part of the composition.',
        'These sweeping marks of colour began to suggest intertwined forms, fragmented shapes spreading across the surface. They reminded me of the way water distorts what we see: the shifting image of a reflection, or the world viewed through the moving surface of the sea.',
        'I became interested in this watery lens, in the way it breaks apart, stretches and rearranges familiar forms. I then introduced directional interventions into the compositions, creating a second, more disruptive visual reading — a tension between the fluid movement of the paint and the forces that interrupt it.',
        'The result is a series of shifting landscapes, somewhere between abstraction and recognition, where forms seem to emerge, dissolve and reconnect.',
      ],
    },
    {
      title: 'Becoming',
      productRows: [
        ['salamanca', 'trina', 'marina'],
        ['amalia', 'zaira', 'ariadna'],
        ['newman', 'moonlight'],
      ],
      tagline: 'An exploration of identity, contradiction and transformation.',
      paragraphs: [
        'Becoming is a serie of sculptural works exploring the complexity of human existence and the continuous construction of identity.',
        'Through figurative forms, textures and symbolic elements, the serie investigates the tensions between seemingly opposing dimensions of being: reason and instinct, strength and vulnerability, stillness and movement, inheritance and autonomy, the visible and the hidden.',
        'Each figure embodies a different encounter between these forces, exploring how they coexist, shape one another and influence the ways in which we understand ourselves.',
        'The works also question the boundaries imposed by culture, inherited identities and the roles we learn to inhabit. They invite us to reconsider what we have accepted as part of ourselves, what we have been taught to reject, and what remains possible beyond those definitions.',
        'Rather than proposing fixed identities or ideal states of being, Becoming embraces the unfinished nature of human experience. It explores transformation not as a destination, but as an ongoing process of discovery, integration and reinvention.',
      ],
      closing: 'We are not finished beings. We are constantly becoming.',
    },
    {
      title: 'The Trip',
      productRows: [['seaandforest', 'thewalk', 'mistify']],
      paragraphs: [
        'The Trip began with the idea of taking my sculptural characters on a journey, allowing them to travel beyond their original forms and enter the world of painting.',
        'Combining ceramic faces with acrylic-painted backgrounds, this series places these characters within different landscapes and imaginary territories. From mountains to lush jungles, each scene offers a new environment to explore, a different atmosphere to inhabit.',
        'Yet not every journey takes place in a physical landscape. In *Mistify*, the character seems immersed in an inner, almost psychedelic world — a place shaped by imagination rather than geography.',
        'Through the combination of sculpture and painting, The Trip explores the relationship between characters and their surroundings, between the tangible and the imagined, inviting us to travel beyond familiar territories and embrace the unexpected.',
      ],
    },
    {
      title: 'Connected',
      productRows: [['floral-dream-1', 'floral-dream-2', 'master']],
      paragraphs: [
        'When I was a child, I used to make drawings filled with tangled lines and endless doodles. Hidden within this web of shapes, you could find figures, characters and objects. People loved looking through the drawings, searching for things they could recognize, discovering unexpected forms along the way.',
        'I have always had a strong sense of connection, an intuition that everything is part of something larger, an immense and continuous whole. Looking back, I wonder if that childhood game was an unconscious way of expressing this feeling: creating a world in which everything was connected, and where countless forms could emerge from the same intricate web.',
        '**Connected** grew out of a desire to revisit that visual language and explore its possibilities. Through layers of ink, colored pencils, patterns, shapes and textures, I played with the relationship between chaos and order, abstraction and recognition, the whole and its individual parts.',
        'Each drawing becomes a small universe to get lost in, where the eye wanders, discovers and makes connections of its own. What first appears as an intricate tangle gradually reveals unexpected forms, reminding us that what we see often depends on how we choose to look.',
      ],
    },
  ];

  function createWorkCard(product) {
    const image = product.featuredImage || product.images?.[0];
    if (!image) {
      console.error(`Featured product "${product.id}" has no image.`);
      return null;
    }

    const card = document.createElement('button');
    card.className = 'work-card';
    card.type = 'button';
    card.dataset.productId = product.id;
    if (product.featuredImage) card.dataset.featuredImage = product.featuredImage;
    card.setAttribute('aria-label', `View ${product.name}`);

    const artwork = document.createElement('img');
    artwork.src = image;
    artwork.alt = product.name;
    artwork.loading = 'lazy';
    card.appendChild(artwork);

    const caption = document.createElement('span');
    caption.className = 'work-caption';

    const name = document.createElement('span');
    name.className = 'work-name';
    name.textContent = product.name;
    caption.appendChild(name);

    const details = [];
    if (product.dims) {
      const { w, h, d } = product.dims;
      details.push(d > 0 ? `${w} × ${h} × ${d} cm` : `${w} × ${h} cm`);
    }
    if (product.year) details.push(String(product.year));

    if (details.length) {
      const metadata = document.createElement('span');
      metadata.className = 'work-metadata';
      metadata.textContent = details.join(' · ');
      caption.appendChild(metadata);
    }

    card.appendChild(caption);
    return card;
  }

  collections.forEach(collection => {
    const section = document.createElement('section');
    section.className = 'work-collection';
    const sectionId = collection.anchorId || `collection-${collection.title.toLowerCase().replace(/\s+/g, '-')}`;
    section.setAttribute('aria-labelledby', sectionId);

    if (collection.hero) {
      const hero = document.createElement('img');
      hero.className = 'work-collection-hero';
      hero.src = collection.hero;
      hero.alt = `${collection.title}, a serie by Stefania Spangenberg`;
      hero.loading = 'lazy';
      section.appendChild(hero);
    }

    const heading = document.createElement('h2');
    heading.className = 'work-collection-title';
    heading.id = sectionId;
    heading.textContent = collection.title;
    section.appendChild(heading);

    if (collection.tagline || collection.paragraphs?.length || collection.closing) {
      const description = document.createElement('div');
      description.className = 'work-collection-description';
      if (collection.tagline) {
        const tagline = document.createElement('p');
        tagline.className = 'work-collection-tagline';
        tagline.textContent = collection.tagline;
        description.appendChild(tagline);
      }

      (collection.paragraphs || []).forEach(text => {
        const paragraph = document.createElement('p');
        text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).forEach(segment => {
          if (segment.startsWith('**') && segment.endsWith('**')) {
            const emphasis = document.createElement('strong');
            emphasis.textContent = segment.slice(2, -2);
            paragraph.appendChild(emphasis);
          } else if (segment.startsWith('*') && segment.endsWith('*')) {
            const emphasis = document.createElement('em');
            emphasis.textContent = segment.slice(1, -1);
            paragraph.appendChild(emphasis);
          } else {
            paragraph.appendChild(document.createTextNode(segment));
          }
        });
        description.appendChild(paragraph);
      });

      if (collection.closing) {
        const closing = document.createElement('p');
        closing.className = 'work-collection-closing';
        closing.textContent = collection.closing;
        description.appendChild(closing);
      }
      section.appendChild(description);
    }

    collection.productRows.forEach(rowIds => {
      const rowProducts = rowIds.map(id => PRODUCTS[id]).filter(Boolean);
      const row = document.createElement('div');
      row.className = 'work-collection-row';
      row.style.setProperty('--collection-row-count', rowProducts.length);
      rowProducts.forEach(product => {
        const card = createWorkCard(product);
        if (card) row.appendChild(card);
      });
      section.appendChild(row);
    });

    collectionsContainer.appendChild(section);
  });
})();
