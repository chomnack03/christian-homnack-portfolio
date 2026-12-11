const galleries = {
  caws: [
    ['assets/photos/caws-01.jpg', 'Close-up of the CAWS water system filter housing, piping, and pressure gauge', 'FILTER ASSEMBLY'],
    ['assets/photos/caws-02.jpg', 'Full-scale Clean Accessible Water Solutions treatment system', 'SYSTEM OVERVIEW'],
    ['assets/photos/caws-03.jpg', 'Close-up of a cartridge filter housing and connected water lines', 'FILTRATION DETAIL']
  ],
  rebar: [
    ['assets/photos/rebar-01.jpg?v=rebar-6', 'Close-up of a structural steel member and joint', 'MEMBER DETAIL'],
    ['assets/photos/rebar-02.jpg?v=rebar-6', 'Metal framing and structural connection detail', 'CONNECTION DETAIL'],
    ['assets/photos/rebar-03.jpg?v=rebar-6', 'Structural framing members at a construction joint', 'FRAME DETAIL'],
    ['assets/photos/rebar-04.jpg?v=rebar-6', 'Rebar truss specimen prepared for evaluation', 'TRUSS SPECIMEN']
  ],
  penndot: [
    ['assets/photos/penndot-01.png', 'Bridge abutment and concrete wall under construction', 'BRIDGE ABUTMENT'],
    ['assets/photos/penndot-02.png', 'Nighttime demolition work on an interstate bridge', 'NIGHT DEMOLITION'],
    ['assets/photos/penndot-03.png', 'Bridge deck reinforcement and paving gantry', 'DECK CONSTRUCTION'],
    ['assets/photos/penndot-04.png', 'Bridge deck construction with concrete pump and crane', 'BRIDGE DECK'],
    ['assets/photos/penndot-05.png', 'Field crew observing bridge foundation work beside drilling equipment', 'FOUNDATION WORK'],
    ['assets/photos/penndot-06.png', 'Nighttime work platform beneath bridge girders', 'GIRDER INSPECTION'],
    ['assets/photos/penndot-07.png', 'Crane lifting a concrete bridge girder into position at night', 'GIRDER PLACEMENT'],
    ['assets/photos/penndot-08.png', 'Bridge abutment formwork and reinforcing steel installation', 'ABUTMENT FORMWORK'],
    ['assets/photos/penndot-09.png', 'Bridge construction site with crane and loader', 'CONSTRUCTION SITE'],
    ['assets/photos/penndot-10.png', 'Concrete quality-control sampling and testing', 'CONCRETE TESTING'],
    ['assets/photos/penndot-11.png', 'Concrete placement into a bridge form using a bucket', 'CONCRETE PLACEMENT'],
    ['assets/photos/penndot-12.png', 'Bridge demolition and earthwork with crane and excavator', 'BRIDGE DEMOLITION'],
    ['assets/photos/penndot-13.png', 'Field measurement of a concrete bridge pier', 'FIELD MEASUREMENT'],
    ['assets/photos/penndot-14.png', 'Bridge underside and support structure inspection view', 'BRIDGE STRUCTURE']
  ]
};

document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const key = gallery.dataset.gallery;
  (galleries[key] || []).forEach(([src, alt, label], index) => {
    const tile = document.createElement('figure');
    tile.className = 'photo-tile';
    const image = document.createElement('img');
    image.src = src;
    image.alt = alt;
    image.loading = 'lazy';
    image.onerror = () => { image.hidden = true; tile.classList.add('photo-placeholder'); };
    const caption = document.createElement('figcaption');
    caption.className = 'tile-label';
    caption.textContent = `${String(index + 1).padStart(2, '0')} / ${label}`;
    tile.append(image, caption);
    gallery.append(tile);
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !expanded);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}));
