import Layout from '../../components/Layout';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ProductGuideStyles, GuideTable, SampleAndOrder, RelatedReading } from '../../components/ProductGuide';

const PAGES = {
  'rsc-boxes': {
    title: 'RSC Box Manufacturer India, Cartons for USA & UK | Whizzpack',
    description: 'RSC box manufacturer in Rajkot, India. Regular slotted cartons (FEFCO 0201) in single and double wall, 23 to 48 ECT, custom sizes. MOQ 5,000 per size.',
    h1: 'RSC Box Manufacturer: Regular Slotted Corrugated Boxes (RSC)',
    subtitle: 'The standard shipping carton, made to your exact size in Rajkot, India, and shipped flat to your port',
    tag: 'RSC Boxes',
    overviewTitle: 'What an RSC box is, and when to choose it',
    image: '/corrugated-boxes/rsc-box.webp',
    imageAlt: 'Closed kraft RSC corrugated box with a two colour Whizzpack logo printed on the long side',
    intro: [
      'A Regular Slotted Container (RSC, FEFCO 0201) is the plain shipping carton most warehouses already use. It has four flaps at the top and four at the bottom, and the two long flaps meet in the middle so one strip of tape closes it. There is very little paper waste, so it is normally the lowest cost box style for a given size and strength.',
      'Choose an RSC box when the box is there to protect and move your product. If the box is also the gift or the unboxing moment, look at a mailer or a printed die-cut box instead. We make RSC boxes in A, B, C and E flute and in BC double wall, to your inside dimensions.',
    ],
    specs: [
      { label: 'Box Style', value: 'FEFCO 0201 (RSC)' },
      { label: 'Flute Types', value: 'A, B, C, E and BC (double wall)' },
      { label: 'Wall Construction', value: 'Single wall (3-ply) and double wall (5-ply)' },
      { label: 'Burst Factor', value: '14 BF to 30 BF, depending on ply and liner' },
      { label: 'ECT Rating', value: '23 ECT to 48 ECT' },
      { label: 'Liner Weight', value: '150 to 400 GSM' },
      { label: 'Liner Options', value: 'Brown kraft, test liner or white top' },
      { label: 'Size Range', value: 'Custom, up to 1200 x 800 x 800 mm' },
      { label: 'MOQ', value: '5,000 units per size' },
      { label: 'Production Time', value: '15 to 20 working days from approved sample' },
      { label: 'Papers', value: 'Test reports with every order, FSC board on request' },
    ],
    guide: {
      tag: 'Choose the Board',
      title: 'Which board does your product need?',
      text: 'Start from the packed weight of one box, then think about how high the boxes will be stacked. Use this as a first guess. We confirm the board after you share the weight, size and stacking height.',
      head: ['Packed weight', 'Board to start with', 'Good for'],
      rows: [
        ['Up to 5 kg', 'B flute, 3-ply', 'Small goods, cans, boxes that need a cleaner print'],
        ['5 to 15 kg', 'C flute, 3-ply, 32 ECT', 'Most export cartons, clothing, homeware, dry food'],
        ['15 to 20 kg', 'C flute with heavier liners, 44 ECT', 'Books, bottles, dense goods on a single pallet'],
        ['Above 20 kg', 'BC double wall, 5-ply', 'Machine parts, tall pallet stacks, long sea routes'],
      ],
      note: 'Boxes lose part of their strength in damp containers. If your goods sit at sea for weeks or in a humid warehouse, go one step stronger than the table suggests.',
    },
    benefits: [
      { title: 'Ships flat, so freight costs less', body: 'RSC boxes travel folded flat and are opened at your warehouse. Flat boxes take up to 80% less container space than boxes that are already set up.' },
      { title: 'Made to your inside size', body: 'Give us the length, width and height inside the box. We work out the cutting size, so the product fits without extra filling material or a tight lid.' },
      { title: 'Tested before it leaves', body: 'We check bursting strength and ECT on each production run and send the test report with the order, so your team can compare it with the sample you approved.' },
      { title: 'Easy to recycle', body: 'The box is paper with water-based ink, so it goes in the normal cardboard bin. Recycled liners and FSC board are available if your retailer asks for them.' },
    ],
    benefitsTitle: 'Why importers use RSC boxes',
    applicationsTitle: 'What buyers pack in RSC boxes',
    applicationsText: 'The same box style works for many products. What changes is the board grade, the size and any inserts.',
    applications: [
      'Export cartons and warehouse stock',
      'Consumer electronics with inserts',
      'Supplements and pharmacy goods',
      'Clothing and home textiles',
      'Packed dry food and spices',
      'E-commerce and Amazon shipments',
    ],
    sampleTitle: 'What to check on your sample box',
    sampleChecks: [
      { title: 'Fit.', body: 'Pack your real product with its inserts. It should not rattle, and the flaps should close flat without force.' },
      { title: 'Flaps.', body: 'The two outer flaps should meet in the middle with no gap and no overlap.' },
      { title: 'Folds.', body: 'Open and fold the box a few times. The outer paper should not crack along the fold lines.' },
      { title: 'Stacking.', body: 'Put weight on a packed box for a day, close to what the bottom box on a pallet will carry, and look for bulging sides.' },
      { title: 'Tape.', body: 'Close it with the tape your warehouse uses and check that it holds on the paper surface.' },
    ],
    quoteNeeds: 'Send the inside size (L x W x H), packed weight, how high you stack, any print, quantity and destination port.',
    readingTitle: 'More help with RSC boxes',
    reading: [
      { href: '/blogs/rsc-corrugated-boxes-manufacturer-india', label: 'Buying RSC boxes from India: sizes, print and terms' },
      { href: '/blogs/b-flute-vs-c-flute-vs-e-flute-corrugated-boxes', label: 'B, C or E flute: which one to order' },
      { href: '/blogs/corrugated-box-sizes-grades-buyers-guide', label: 'Box sizes and board grades explained' },
      { href: '/blogs/corrugated-boxes-quality-certification-india', label: 'How to check box quality before you pay' },
      { href: '/corrugated-boxes/double-wall', label: 'Need more strength? See double wall boxes' },
      { href: '/pizza-boxes', label: 'Food delivery? See pizza boxes' },
    ],
    ctaTitle: 'Ready to order RSC boxes?',
    faqs: [
      {
        q: 'What is the difference between B flute and C flute RSC boxes?',
        a: 'C flute is about 4mm thick. It stacks better and cushions more, so it is the usual choice for export cartons. B flute is about 3mm thick. It resists crushing and punctures well and gives a smoother print, which suits cans and retail display boxes. We make RSC boxes in both.',
      },
      {
        q: 'What is the minimum order quantity for RSC corrugated boxes?',
        a: 'The minimum is 5,000 units per size. If you need several sizes, send us the full list with quantities and we will quote them together so they can travel in one container.',
      },
      {
        q: 'Can you make RSC boxes to the exact inside dimensions I need?',
        a: 'Yes. Every order is made to your inside length, width and height. Corrugated board is thick and folds with small variations, so the usual tolerance is about 3mm either way. Tell us if your product needs a closer fit and we will confirm it on the sample.',
      },
      {
        q: 'Do your RSC boxes meet ISTA or ASTM packaging standards?',
        a: 'ISTA and ASTM D4169 tests are done on the packed box with your product inside, not on an empty box. We make the board to the ECT and burst strength you ask for, and we can arrange a third-party lab test of the packed sample if your retailer or Amazon needs a report.',
      },
      {
        q: 'What documents come with each shipment?',
        a: 'You receive the commercial invoice, packing list, bill of lading, certificate of origin and the board test report. If your buyer or customs broker needs another document, tell us before production starts.',
      },
      {
        q: 'How long does an RSC box order take?',
        a: 'Production takes 15 to 20 working days from the approved sample. Sailing time depends on the port, the route and world shipping conditions, so we share the latest estimate with your quote.',
      },
    ],
  },

  'double-wall': {
    title: 'Double Wall Corrugated Boxes from India, 5-Ply | Whizzpack',
    description: 'Factory-direct double wall corrugated boxes from Rajkot, India. BC and EB flute, 5-ply, ECT 44-51, for heavy export goods. MOQ 5,000.',
    h1: 'Double Wall Corrugated Boxes',
    subtitle: 'Strong 5-ply boxes for heavy, fragile or tall-stacked goods, made to your size in Rajkot, India',
    tag: 'Double Wall',
    overviewTitle: 'When you need double wall',
    image: '/corrugated-boxes/double-wall-box.webp',
    imageAlt: 'Double wall corrugated box with the two layers of fluting visible at the corner',
    intro: [
      'A double wall box has two layers of fluting between three flat liners, which makes it 5-ply. It holds more weight and keeps its shape longer under a stack than a single wall box of the same size. That matters most for the bottom boxes in a container, which carry the load for the whole voyage.',
      'Move to double wall when one packed box weighs more than about 20 kg, when pallets are stacked two or three high, or when a broken item costs far more than the box. For lighter goods, single wall is cheaper, takes less space and is usually enough.',
    ],
    specs: [
      { label: 'Box Style', value: 'FEFCO 0201 (RSC), die-cut or custom style' },
      { label: 'Flute Combination', value: 'BC flute (standard) or EB flute (thinner, better print)' },
      { label: 'Wall Construction', value: '5-ply: 3 liners and 2 fluting layers' },
      { label: 'Wall Thickness', value: 'BC about 6 to 7 mm, EB about 4 mm' },
      { label: 'ECT Rating', value: '44 ECT to 51 ECT' },
      { label: 'Box Compression Test', value: 'Up to 700 kgf, depending on box size' },
      { label: 'Load per Box', value: 'Up to 35 kg, depending on box size and board' },
      { label: 'Liner Weight', value: '150 to 400 GSM kraft or test liner' },
      { label: 'MOQ', value: '5,000 units per size' },
      { label: 'Production Time', value: '15 to 20 working days from approved sample' },
    ],
    guide: {
      tag: 'BC or EB',
      title: 'BC flute or EB flute?',
      text: 'Both are double wall, but they do different jobs. Most export buyers need BC. EB is for buyers who want a strong box that still looks good on a shelf or takes less room.',
      head: ['', 'BC flute', 'EB flute'],
      rows: [
        ['Thickness', 'About 6 to 7 mm', 'About 4 mm'],
        ['Stacking strength', 'Highest of the two', 'Lower than BC with the same liners'],
        ['Cushioning', 'Better for fragile and heavy goods', 'Moderate'],
        ['Print surface', 'Fine for logos and handling marks', 'Smoother, better for detailed print'],
        ['Space when flat', 'Fewer boxes per pallet', 'More boxes per pallet'],
        ['Typical use', 'Machine parts, ceramics, long sea freight', 'Retail packs, wine gift boxes, small heavy items'],
      ],
      note: 'If you are replacing a box you already buy, send us one. We can measure the board and quote the same construction, or suggest a lighter one if it is stronger than you need.',
    },
    benefits: [
      { title: 'More stacking strength', body: 'Our double wall boxes are rated 44 to 51 ECT. A common single wall export box is 32 ECT. The higher rating lets you stack pallets with less risk of the bottom row giving way.' },
      { title: 'Better protection from knocks', body: 'Two fluting layers absorb more of the shock when a box is dropped or hit by a forklift. For glass, ceramics and machined parts, add inserts so items cannot touch each other.' },
      { title: 'Options for damp routes', body: 'We can add a water-resistant coating for humid ports and long voyages. Wax-coated and VCI options for metal parts can be quoted too. Wax-coated board is harder to recycle, so choose it only when you need it.' },
      { title: 'Can replace some wooden crates', body: 'Heavy board boxes are lighter than wood, fold flat after use and avoid the heat treatment stamp that wooden crates need at the border.' },
    ],
    benefitsTitle: 'What you get for the extra board',
    applicationsTitle: 'What buyers ship in double wall boxes',
    applicationsText: 'Double wall makes sense where the goods are heavy, fragile or stored in tall stacks.',
    applications: [
      'Automotive parts',
      'Machinery and spare parts',
      'Ceramics and glassware',
      'Tools and hardware',
      'Small kitchen appliances',
      'Goods stored on tall pallets',
    ],
    sampleTitle: 'What to check on your sample box',
    sampleChecks: [
      { title: 'Edge of the board.', body: 'Look at a cut edge. You should see two separate fluting layers, evenly shaped and not crushed.' },
      { title: 'Inside size.', body: 'The wall is thicker than single wall, so the outside of the box is larger for the same inside size. Check that it still fits your pallet and racks.' },
      { title: 'Folds.', body: 'Thick board can crack if the fold lines are weak. Fold all flaps and check the outer paper.' },
      { title: 'Loaded test.', body: 'Pack it to full weight, lift it by the bottom and by the hand holes if you have them, and leave it stacked overnight.' },
      { title: 'Test report.', body: 'Compare the ECT and compression figures with what your warehouse or carrier asks for.' },
    ],
    quoteNeeds: 'Send the inside size, packed weight, pallet size, how many boxes high you stack, quantity and destination port. If you have a target ECT or compression figure, include it.',
    readingTitle: 'More help with strong boxes',
    reading: [
      { href: '/blogs/single-wall-vs-double-wall-corrugated-boxes', label: 'Single wall or double wall: how to decide' },
      { href: '/blogs/heavy-duty-corrugated-boxes-export-shipping', label: 'Heavy-duty boxes for export shipping' },
      { href: '/blogs/corrugated-box-ect-rating-vs-burst-strength', label: 'ECT and burst strength in plain words' },
      { href: '/blogs/corrugated-boxes-electronics-brands-india', label: 'Boxes for electronics brands' },
      { href: '/corrugated-boxes/rsc-boxes', label: 'Lighter goods? See RSC boxes' },
      { href: '/packaging-australia', label: 'Shipping to Australia? Read this first' },
    ],
    ctaTitle: 'Ready to order double wall boxes?',
    faqs: [
      {
        q: 'What is BC flute and why is it used for heavy boxes?',
        a: 'BC flute joins a layer of B flute and a layer of C flute in one 5-ply board, about 6 to 7mm thick. C flute gives stacking strength and cushioning. B flute resists crushing and punctures and gives a better surface for print. Together they suit heavy goods on long sea routes.',
      },
      {
        q: 'How much weight can a double wall corrugated box hold?',
        a: 'It depends on the box size and the liners. As a guide, a 400 x 300 x 300 mm double wall box with 150 GSM kraft liners holds about 20 to 30 kg when it is sealed well and stacked on a pallet. Send us your packed weight and stacking height and we will recommend the board for your order.',
      },
      {
        q: 'Can double wall boxes be printed?',
        a: 'Yes. One or two colour flexo print works well on BC flute for logos, handling marks and barcodes. If you need photo-quality print on a strong box, ask us about EB flute or a litho-laminated outer sheet.',
      },
      {
        q: 'Can you pack the boxes on pallets for us?',
        a: 'Yes. We can stack the flat boxes on pallets, stretch wrap them and add your labels. Tell us the pallet size your warehouse accepts, such as 1200 x 1000 mm for the UK or 48 x 40 inches for the USA, before production starts.',
      },
      {
        q: 'What is the difference between ECT and bursting strength?',
        a: 'ECT (Edge Crush Test) shows how much stacking pressure the edge of the board can take, so it matters for pallets and containers. Bursting strength (Mullen test) shows how well the flat side resists being pushed through or punctured. We test both on each production run.',
      },
      {
        q: 'How long does a double wall order take to produce?',
        a: 'Production takes 15 to 20 working days after you approve the sample. We share the latest sailing estimate for your port with the quote, because voyage times change through the year.',
      },
    ],
  },

  'custom-printed': {
    title: 'Custom Printed Corrugated Boxes with Logo, India | Whizzpack',
    description: 'Factory-direct custom printed corrugated boxes from India. 1 to 4 colour flexo print, litho-laminate options. MOQ 5,000.',
    h1: 'Custom Printed Corrugated Boxes',
    subtitle: 'Boxes with your logo, colours and artwork, printed and made in Rajkot, India, with a free sample first',
    tag: 'Custom Printed',
    overviewTitle: 'Print that suits your product and budget',
    image: '/corrugated-boxes/custom-printed-box.webp',
    imageAlt: 'Kraft corrugated box printed with a two colour logo on the front panel and the lid',
    intro: [
      'A printed box does two jobs. It protects your product, and it is often the first thing your customer sees. You do not always need full colour for that. A clean one or two colour logo on brown kraft looks good, costs less and suits most shipping boxes.',
      'If the box sits on a shop shelf or is part of the gift, full colour litho print on a white surface is worth the extra cost. We offer both, send a digital proof before any plates are made, and give you a free sample to approve before production.',
    ],
    specs: [
      { label: 'Print Method', value: 'Flexo (standard) or litho-laminate (full colour)' },
      { label: 'Colours', value: '1 to 4 Pantone colours for flexo, CMYK for litho' },
      { label: 'Ink Type', value: 'Water-based' },
      { label: 'Print Area', value: 'All four sides and the flaps, inside print on request' },
      { label: 'Flute Options', value: 'B, C, E and BC double wall' },
      { label: 'Surface', value: 'Brown kraft, white top kraft or coated white' },
      { label: 'Smallest Detail (flexo)', value: '2 mm lines and 8 pt text' },
      { label: 'Colour Check', value: 'Matched to your Pantone reference and approved sample' },
      { label: 'MOQ', value: '5,000 units per design' },
      { label: 'Production Time', value: '15 to 20 working days from artwork approval' },
    ],
    guide: {
      tag: 'Print Method',
      title: 'Flexo or litho-laminate?',
      text: 'This choice affects your cost more than anything else in the artwork. Pick the simplest method that does the job.',
      head: ['', 'Flexo print', 'Litho-laminate'],
      rows: [
        ['How it works', 'Ink goes straight onto the board', 'A printed sheet is glued onto the board'],
        ['Best for', 'Logos, text, solid shapes, barcodes', 'Photos, gradients, small detail'],
        ['Colours', '1 to 4', 'Full colour'],
        ['Cost', 'Lower. Each colour needs its own plate', 'Higher. Adds a printed sheet and a gluing step'],
        ['Typical boxes', 'Shipping cartons, mailers, food boxes', 'Gift boxes, cosmetics, retail display'],
        ['Reorders', 'Plates are kept and used again', 'Same artwork files are used again'],
      ],
      note: 'Colours look darker and warmer on brown kraft than on your screen. If an exact brand colour matters, ask for white top board or print a white base first.',
    },
    benefits: [
      { title: 'You approve before we print', body: 'You get a digital proof on the exact box layout, then a free physical sample. Production starts only after you say yes in writing.' },
      { title: 'Colour matched to your brand', body: 'Give us your Pantone numbers. The printed sample you approve becomes the standard for the whole order.' },
      { title: 'Still easy to recycle', body: 'Water-based ink does not stop the box from being recycled with other cardboard. Plastic film lamination does make recycling harder, so ask for a water-based coating instead if this matters to you.' },
      { title: 'Room for the useful details', body: 'We can print barcodes, recycling marks, handling signs, batch panels and country of origin text along with your branding, so you do not need extra stickers.' },
    ],
    benefitsTitle: 'How we keep printed orders safe',
    applicationsTitle: 'Where printed boxes work well',
    applicationsText: 'Most buyers use printed boxes where the customer opens the box or sees it on a shelf.',
    applications: [
      'Online brands and unboxing',
      'Subscription boxes',
      'Shelf-ready retail packs',
      'Cosmetics and candles',
      'Packed food and drinks',
      'Shipping cartons with clear marks',
    ],
    sampleTitle: 'What to check on your printed sample',
    sampleChecks: [
      { title: 'Colour in daylight.', body: 'Compare it with your Pantone book or an approved item near a window, not on a screen.' },
      { title: 'Small text.', body: 'Read every line, including the barcode number and the country of origin. Scan the barcode with a phone.' },
      { title: 'Position.', body: 'Check that the logo is centred after the box is folded and that nothing important sits on a fold or under tape.' },
      { title: 'Rubbing.', body: 'Rub the print with a dry cloth. Ink should not come off on your hands or on a neighbouring box.' },
      { title: 'Colour overlap.', body: 'Where two colours meet, look for white gaps or blurred edges.' },
    ],
    quoteNeeds: 'Send the box size, number of print colours, which sides are printed, your artwork file (AI, PDF or EPS), quantity and destination port. No artwork yet? A sketch and your logo are enough to start.',
    readingTitle: 'More help with printed boxes',
    reading: [
      { href: '/blogs/custom-printed-corrugated-boxes-ecommerce-guide', label: 'Custom printed boxes for online brands' },
      { href: '/blogs/mailer-boxes-subscription-brands-india', label: 'Mailer boxes for subscription brands' },
      { href: '/blogs/corrugated-box-quote-india-what-to-know', label: 'What to send when you ask for a quote' },
      { href: '/blogs/corrugated-boxes-cosmetics-beauty-brands', label: 'Boxes for cosmetics and beauty brands' },
      { href: '/pizza-boxes', label: 'Printed pizza boxes' },
      { href: '/cotton-dust-bags', label: 'Matching cotton pouches for the inside' },
    ],
    ctaTitle: 'Ready to order custom printed boxes?',
    faqs: [
      {
        q: 'What file format should I send for artwork?',
        a: 'Adobe Illustrator (.ai), print-ready PDF or EPS files work best because the lines stay sharp at any size. For litho print with photos, send images at 300 DPI. We can send you a flat layout of your box first, so your designer can place everything correctly.',
      },
      {
        q: 'Can you match my brand\'s Pantone colour?',
        a: 'Yes, we print flexo jobs to Pantone Solid Coated references. Paper colour changes the result, so the same ink looks different on brown kraft and on white board. That is why you approve a printed sample before we start, and that sample becomes the standard for the full order.',
      },
      {
        q: 'Are your printed boxes safe for food products?',
        a: 'Printed boxes are fine as the outer pack for food that is already wrapped, in a bag or in a jar. If food will touch the box itself, tell us at the start. The board, inner liner and ink then need to be food grade for your country, and we will quote that version with the supporting papers.',
      },
      {
        q: 'What is the difference between flexo printing and litho-laminated boxes?',
        a: 'Flexo prints ink directly on the corrugated board. It costs less and is right for logos, text and solid colours. Litho-laminate prints a separate paper sheet in full colour and glues it to the board. It gives photo quality at a higher cost.',
      },
      {
        q: 'Can I order several designs?',
        a: 'Yes. The minimum is 5,000 units per design and box size. If your designs share the same box size, tell us, because they can use the same cutting tool and often the same board.',
      },
      {
        q: 'Can printed corrugated boxes be recycled?',
        a: 'Yes. Boxes printed with water-based ink go into normal cardboard recycling in the USA and UK. Boxes with a plastic film on the outside are harder to recycle, so choose a water-based coating if you want to avoid that.',
      },
    ],
  },
};

function CheckIcon() {
  return (
    <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:22,height:22,borderRadius:'50%',background:'#0F1F4B',flexShrink:0,marginTop:2}}>
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </span>
  );
}

export default function CorrugatedBoxVariant({ navHtml, footerHtml, page, slug }) {
  const canonical = `https://www.whizzpack.in/corrugated-boxes/${slug}`;

  const schema = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.whizzpack.in/" },
        { "@type": "ListItem", "position": 2, "name": "Corrugated Boxes", "item": "https://www.whizzpack.in/corrugated-boxes" },
        { "@type": "ListItem", "position": 3, "name": page.tag, "item": canonical },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Corrugated box manufacturing",
      "name": page.h1,
      "description": page.description,
      "brand": { "@type": "Brand", "name": "Whizzpack" },
      "areaServed": ["United States", "United Kingdom", "European Union", "Australia"],
      "provider": {
        "@type": "Organization",
        "name": "Whizzpack Packing Solutions",
        "url": "https://www.whizzpack.in",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rajkot",
          "addressRegion": "Gujarat",
          "addressCountry": "IN"
        }
      },
      "image": `https://www.whizzpack.in${page.image}`
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": page.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": { "@type": "Answer", "text": faq.a }
      }))
    }
  ]);

  return (
    <Layout
      title={page.title}
      description={page.description}
      canonical={canonical}
      ogType="website"
      ogImage="https://www.whizzpack.in/share/corrugated-boxes.jpg"
      schema={schema}
      navHtml={navHtml}
      footerHtml={footerHtml}
    >
      <style>{`
        .vp-hero{background:linear-gradient(135deg,#0F1F4B 0%,#1a3268 100%);padding:96px 0 64px;position:relative;overflow:hidden}
        .vp-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 60% 40%,rgba(240,90,40,.13),transparent 70%)}
        .vp-hero .wrap{max-width:1100px;margin:0 auto;padding:0 24px;position:relative}
        .vp-breadcrumb{display:flex;align-items:center;gap:8px;font-size:.8rem;color:rgba(255,255,255,.55);margin-bottom:20px;flex-wrap:wrap}
        .vp-breadcrumb a{color:rgba(255,255,255,.55);text-decoration:none}.vp-breadcrumb a:hover{color:#F05A28}
        .vp-breadcrumb span{color:rgba(255,255,255,.35)}
        .vp-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#F05A28;background:rgba(240,90,40,.1);border:1px solid rgba(240,90,40,.3);padding:5px 14px;border-radius:100px;margin-bottom:14px}
        .vp-hero h1{font-size:clamp(1.9rem,4.5vw,2.9rem);font-weight:900;color:#fff;margin:0 0 16px;line-height:1.18;max-width:720px}
        .vp-hero p{font-size:1.05rem;color:rgba(255,255,255,.72);max-width:680px;line-height:1.72;margin:0 0 32px}
        .vp-cta-group{display:flex;gap:14px;flex-wrap:wrap}
        .vp-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:10px;font-weight:700;font-size:.95rem;text-decoration:none;transition:transform .2s,box-shadow .2s}
        .vp-btn:hover{transform:translateY(-2px)}
        .vp-btn-primary{background:#F05A28;color:#fff;box-shadow:0 6px 20px rgba(240,90,40,.35)}
        .vp-btn-ghost{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25)}

        .vp-section{padding:72px 0}
        .vp-section:nth-child(odd){background:#f7f8fb}
        .vp-section .wrap{max-width:1100px;margin:0 auto;padding:0 24px}
        .vp-section-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#F05A28;background:rgba(240,90,40,.08);border:1px solid rgba(240,90,40,.22);padding:4px 12px;border-radius:100px;margin-bottom:12px}
        .vp-section h2{font-size:clamp(1.5rem,3vw,2rem);font-weight:800;color:#0F1F4B;margin:0 0 16px;line-height:1.25}
        .vp-section > .wrap > p{font-size:1rem;color:#555;line-height:1.75;margin-bottom:14px;max-width:820px}

        .vp-intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
        @media(max-width:860px){.vp-intro-grid{grid-template-columns:1fr}}
        .vp-intro-img{border-radius:16px;overflow:hidden;box-shadow:0 20px 50px rgba(15,31,75,.15)}
        .vp-intro-img img{width:100%;height:380px;object-fit:cover;display:block;background:#fff}
        @media(max-width:860px){.vp-intro-img img{height:280px}}

        .vp-specs-table{width:100%;border-collapse:collapse;margin-top:32px;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(15,31,75,.08)}
        .vp-specs-table tr:nth-child(odd){background:#fff}
        .vp-specs-table tr:nth-child(even){background:#f7f8fb}
        .vp-specs-table td{padding:13px 20px;font-size:.93rem;border-bottom:1px solid #eaecf0}
        .vp-specs-table td:first-child{font-weight:700;color:#0F1F4B;width:42%;border-right:1px solid #eaecf0}
        .vp-specs-table td:last-child{color:#444}
        .vp-specs-table tr:last-child td{border-bottom:none}

        .vp-benefits-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}
        @media(max-width:700px){.vp-benefits-grid{grid-template-columns:1fr}}
        .vp-benefit-card{background:#fff;border:1px solid #e4e9f0;border-radius:16px;padding:28px 24px;box-shadow:0 4px 16px rgba(15,31,75,.06)}
        .vp-benefit-card h3{font-size:1rem;font-weight:800;color:#0F1F4B;margin:0 0 10px}
        .vp-benefit-card p{font-size:.9rem;color:#555;line-height:1.7;margin:0}

        .vp-apps-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:32px}
        @media(max-width:700px){.vp-apps-grid{grid-template-columns:1fr 1fr}}
        @media(max-width:420px){.vp-apps-grid{grid-template-columns:1fr}}
        .vp-app-chip{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e4e9f0;border-radius:10px;padding:14px 16px;font-size:.88rem;font-weight:600;color:#0F1F4B}

        .vp-faq{margin-top:40px}
        .vp-faq-item{background:#fff;border:1px solid #e4e9f0;border-radius:12px;padding:24px 26px;margin-bottom:12px}
        .vp-faq-item h3{font-size:.97rem;font-weight:700;color:#0F1F4B;margin:0 0 10px}
        .vp-faq-item p{font-size:.9rem;color:#555;line-height:1.72;margin:0}

        .vp-cta-section{background:linear-gradient(135deg,#0F1F4B 0%,#1a3268 100%);padding:72px 0;text-align:center;position:relative;overflow:hidden}
        .vp-cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,rgba(240,90,40,.15),transparent 70%)}
        .vp-cta-section .wrap{position:relative;max-width:720px;margin:0 auto;padding:0 24px}
        .vp-cta-section h2{font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:900;color:#fff;margin:0 0 14px}
        .vp-cta-section p{font-size:1rem;color:rgba(255,255,255,.72);margin:0 0 32px;line-height:1.7}
        .vp-related{margin-top:40px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
        .vp-related-link{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:rgba(255,255,255,.8);padding:9px 20px;border-radius:8px;font-size:.85rem;font-weight:600;text-decoration:none;transition:background .2s}
        .vp-related-link:hover{background:rgba(255,255,255,.16)}
      `}</style>
      <ProductGuideStyles />

      {/* Hero */}
      <section className="vp-hero">
        <div className="wrap">
          <nav className="vp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/corrugated-boxes">Corrugated Boxes</Link><span>/</span>
            <span style={{color:'rgba(255,255,255,.8)'}}>{page.tag}</span>
          </nav>
          <div className="vp-tag">{page.tag}</div>
          <h1>{page.h1}</h1>
          <p>{page.subtitle}</p>
          <div className="vp-cta-group">
            <a href="/#contact" className="vp-btn vp-btn-primary">Get a Free Quote</a>
            <Link href="/corrugated-boxes" className="vp-btn vp-btn-ghost">All Corrugated Boxes</Link>
          </div>
        </div>
      </section>

      {/* Intro + Image */}
      <section className="vp-section">
        <div className="wrap">
          <div className="vp-intro-grid">
            <div>
              <div className="vp-section-tag">Overview</div>
              <h2>{page.overviewTitle}</h2>
              {page.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="vp-intro-img">
              <img
                src={page.image}
                alt={page.imageAlt}
                width="1200"
                height="1200"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="vp-section">
        <div className="wrap">
          <div className="vp-section-tag">Specifications</div>
          <h2>Technical Specifications</h2>
          <p>These are the usual ranges. Every order is made to your own size and board, so ask if you need something outside them.</p>
          <table className="vp-specs-table">
            <tbody>
              {page.specs.map((row, i) => (
                <tr key={i}>
                  <td>{row.label}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideTable guide={page.guide} />

      {/* Benefits */}
      <section className="vp-section">
        <div className="wrap">
          <div className="vp-section-tag">Why Whizzpack</div>
          <h2>{page.benefitsTitle}</h2>
          <div className="vp-benefits-grid">
            {page.benefits.map((b, i) => (
              <div className="vp-benefit-card" key={i}>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="vp-section">
        <div className="wrap">
          <div className="vp-section-tag">Applications</div>
          <h2>{page.applicationsTitle}</h2>
          <p>{page.applicationsText}</p>
          <div className="vp-apps-grid">
            {page.applications.map((app, i) => (
              <div className="vp-app-chip" key={i}>
                <CheckIcon />
                <span>{app}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SampleAndOrder page={page} productionTime="15 to 20 working days" />

      {/* FAQ */}
      <section className="vp-section">
        <div className="wrap">
          <div className="vp-section-tag">FAQ</div>
          <h2>Frequently Asked Questions</h2>
          <div className="vp-faq">
            {page.faqs.map((faq, i) => (
              <div className="vp-faq-item" key={i}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedReading title={page.readingTitle} links={page.reading} />

      {/* CTA */}
      <section className="vp-cta-section">
        <div className="wrap">
          <h2>{page.ctaTitle}</h2>
          <p>
            Send us your box details and we will reply within 24 hours with a quote and a free sample offer. You buy straight from the factory in Rajkot, with all the export papers included.
          </p>
          <a href="/#contact" className="vp-btn vp-btn-primary" style={{display:'inline-flex',margin:'0 auto'}}>Request a Quote</a>
          <div className="vp-related">
            <Link href="/corrugated-boxes" className="vp-related-link">All Corrugated Boxes</Link>
            <Link href="/cotton-seed-bags" className="vp-related-link">Cotton Bags for Seeds</Link>
            <Link href="/cotton-tote-bags" className="vp-related-link">Cotton Tote Bags</Link>
            <Link href="/about" className="vp-related-link">About Whizzpack</Link>
            <Link href="/blogs" className="vp-related-link">Packaging Guides</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  const { slug } = params;
  const page = PAGES[slug];

  if (!page) {
    return { notFound: true };
  }

  const navHtml = fs.readFileSync(path.join(process.cwd(), 'page-content/nav-sub.html'), 'utf8');
  const footerHtml = fs.readFileSync(path.join(process.cwd(), 'page-content/footer.html'), 'utf8');

  return { props: { page, slug, navHtml, footerHtml } };
}
