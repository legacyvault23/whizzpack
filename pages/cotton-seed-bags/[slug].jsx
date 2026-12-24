import Layout from '../../components/Layout';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ProductGuideStyles, SampleAndOrder, RelatedReading } from '../../components/ProductGuide';

const PAGES = {
  'drawstring': {
    ctaTitle: 'Ready to Order Drawstring Cotton Bags for Seeds?',
    title: 'Drawstring Cotton Bags for Seeds, Muslin Pouches | Whizzpack',
    description: 'Custom drawstring cotton bags for seeds, made to your spec in Rajkot, India. Retail garden pouches to farm sacks. OEKO-TEX options. MOQ 5,000.',
    h1: 'Drawstring Cotton Bags for Seeds',
    subtitle: 'Reusable, biodegradable drawstring cotton bags for seed packaging - from retail garden pouches to bulk farm storage, manufactured factory-direct from India for UK and US seed brands',
    tag: 'Drawstring Bags',
    image: '/cotton-bags/drawstring-bag.webp',
    imageAlt: 'Natural cotton drawstring bag with rope cords pulled closed and a two colour Whizzpack logo',
    overviewTitle: 'Why seed buyers choose a drawstring',
    benefitsTitle: 'What a drawstring bag does well',
    applicationsTitle: 'Where buyers use them',
    applicationsText: 'Small pouches go on retail shelves. Larger ones are used on farms, in nurseries and for storage.',
    sampleTitle: 'What to check on your sample bag',
    sampleChecks: [
      { title: 'Weave.', body: 'Fill it with your smallest seed and shake it over white paper. Nothing should come through the fabric or the seams.' },
      { title: 'Cord.', body: 'Open and close it twenty times. The cord should slide freely and the knots should not pull through.' },
      { title: 'Size when full.', body: 'Measure it filled, not flat. A round load uses up width, so many first samples turn out too narrow.' },
      { title: 'Seams.', body: 'Pull hard at the bottom corners, where a heavy bag fails first.' },
    ],
    quoteNeeds: 'Send the inside size, the seed type and filled weight, cord type, any print, quantity and destination port.',
    readingTitle: 'More help with drawstring bags',
    reading: [
      { href: '/blogs/drawstring-cotton-seed-bags-guide', label: 'Drawstring seed bags: a buying guide' },
      { href: '/blogs/cotton-bags-seeds-sizes-specifications-guide', label: 'Sizes and fabric weights by seed type' },
      { href: '/blogs/muslin-bags-wholesale-india', label: 'Buying muslin bags in bulk' },
      { href: '/blogs/cotton-bags-geological-soil-sampling-oven-drying', label: 'Drawstring bags for soil and rock samples' },
    ],
    intro: [
      'A drawstring cotton bag closes in a second, opens again without tools and lets the seed breathe while it is stored. That makes it handy for garden shops, nurseries and farms where the same bag is opened many times. Customers also keep it and use it again, so your logo stays in view.',
      'We make them from light 100 GSM muslin up to heavy 400 GSM canvas, with a flat tape or a round cord in cotton, jute or recycled polyester. OEKO-TEX Standard 100 fabric is available if your retailer asks for it. Sizes, gussets and linings are made to order from 5,000 units.',
    ],
    specs: [
      { label: 'Fabric Type', value: 'Natural cotton muslin, canvas, or organic cotton' },
      { label: 'Fabric Weight', value: '100 GSM (muslin) to 400 GSM (heavy canvas)' },
      { label: 'Closure Type', value: 'Flat drawstring or tunnel cord (cotton, jute, or recycled)' },
      { label: 'Weave', value: 'Open or tight, chosen to suit your smallest seed' },
      { label: 'Standard Sizes', value: '4"x6" to 20"x30" (custom sizes available)' },
      { label: 'Gusset Option', value: 'Side or bottom gusset for expanded capacity' },
      { label: 'Inner Lining', value: 'Unlined or PE inner lining for moisture-sensitive seeds' },
      { label: 'Colour', value: 'Natural undyed, off-white, or custom dyed' },
      { label: 'Certifications', value: 'OEKO-TEX Standard 100 and GOTS certified cotton on request' },
      { label: 'MOQ', value: '5,000 units per size and specification' },
      { label: 'Production Time', value: '18 to 24 working days from approved sample' },
    ],
    benefits: [
      { title: 'Breathable Natural Cotton', body: 'Air passes through woven cotton, so damp does not stay trapped around the seed the way it can in a sealed plastic bag. Seed still needs to be dry before packing and kept in a cool, dry place.' },
      { title: 'Reusable and Plastic Free', body: 'An unlined bag with a cotton or jute cord has no plastic in it. Your customer can use it again for herbs, bulbs or gifts, and the cotton breaks down naturally at the end of its life.' },
      { title: 'OEKO-TEX Fabric When You Need It', body: 'OEKO-TEX Standard 100 means the textile has been tested for harmful substances. Many garden retailers ask suppliers for it. Tell us at quote stage and we will use certified fabric and send the certificate number so you can check it.' },
      { title: 'Custom Sizes to Fit Your Seed Range', body: 'Sizes run from 4"x6" herb pouches to 20"x30" grain sacks. A gusset adds room without making the bag wider, which helps with bulky seed such as sunflower, pumpkin or maize.' },
    ],
    applications: [
      'Retail seed packet and garden centre display',
      'Commercial seed storage and distribution',
      'Organic farm seed saving and exchange',
      'Nursery and horticultural seed supply',
      'Bulk grain and legume storage',
      'Herb and spice packaging for retail',
    ],
    faqs: [
      {
        q: 'What fabric weight is best for seed storage drawstring bags?',
        a: '120-160 GSM cotton muslin is the most common choice for retail seed bags - light enough for easy filling and labelling, but sturdy enough to protect seeds during handling. For bulk farm storage of larger seeds like maize or sunflower, 200-300 GSM canvas provides additional durability.',
      },
      {
        q: 'Can drawstring bags be made with an inner moisture barrier?',
        a: 'Yes. We can add a thin food-grade PE lining for seed that is sensitive to humidity. The lining keeps damp out, but it also stops the bag from breathing and means the bag is no longer plastic free. Pack only fully dried seed in a lined bag.',
      },
      {
        q: 'Do you offer GOTS certified cotton for drawstring bags?',
        a: 'Yes. GOTS (Global Organic Textile Standard) certified cotton is available for orders requiring organic textile credentials. It comes through our GOTS certified supply partners, with the Transaction Certificate for your order. Ask for it at quote stage, because it affects the price and the fabric booking.',
      },
      {
        q: 'Can the drawstring cord be custom coloured to match our brand?',
        a: 'Yes. Cotton cords are available in natural, black, and custom Pantone-matched colours using OEKO-TEX compliant dyes. Jute cord is available in natural only. Recycled polyester cord comes in more colours, but it is a plastic fibre, so avoid it if you want a fully natural bag.',
      },
      {
        q: 'What is the difference between a flat drawstring and a tunnel cord closure?',
        a: 'A flat drawstring uses a ribbon-style tape threaded through a hem at the top of the bag - simple and cost-effective. A tunnel cord uses a round rope-style cord threaded through a wider casing, providing a more secure closure for heavier contents and a premium retail appearance.',
      },
      {
        q: 'Can drawstring cotton bags be printed with our logo?',
        a: 'Yes. Screen printing, rubber stamp printing, and heat transfer are all available on drawstring bags. For larger print areas or multi-colour designs, see our custom printed cotton seed bags page.',
      },
    ],
  },

  'organic': {
    ctaTitle: 'Ready to Order Organic Cotton Bags for Seeds?',
    title: 'Organic Cotton Bags for Seeds, GOTS Certified | Whizzpack',
    description: 'GOTS certified organic cotton bags for seeds, from Rajkot, India. Transaction Certificates provided. For UK, US and EU organic seed brands. MOQ 5,000.',
    h1: 'Organic Cotton Bags for Seeds',
    subtitle: 'GOTS certified, undyed, fully biodegradable cotton bags for seed packaging - for UK organic garden brands, US USDA NOP farms, and EU organic retailers sourcing factory-direct from India',
    tag: 'Organic Cotton',
    image: '/cotton-bags/gots-organic-bag.webp',
    imageAlt: 'Large natural undyed cotton bag with a stitched top hem and a printed Whizzpack logo',
    overviewTitle: 'What makes the bag organic',
    benefitsTitle: 'What you get with a GOTS order',
    applicationsTitle: 'Who buys organic cotton bags',
    applicationsText: 'Most orders come from brands that already sell organic seed or food and want the bag to match the claim on the label.',
    sampleTitle: 'What to check before you order',
    sampleChecks: [
      { title: 'The certificate.', body: 'Look up the GOTS certificate number on global-standard.org and check that it is still valid.' },
      { title: 'Your claim.', body: 'Decide what you want to print on the bag. "Made with organic cotton" and a GOTS logo have different rules, and the logo needs approval first.' },
      { title: 'Colour.', body: 'Undyed cotton changes slightly from lot to lot and has small brown flecks. Approve a sample that shows the normal range.' },
      { title: 'Shrinkage.', body: 'Wash one sample if your customers will reuse the bag, and measure it again.' },
    ],
    quoteNeeds: 'Send the size, fabric weight, whether you need the GOTS certificate for the finished bag or only for the fabric, any print, quantity and destination port.',
    readingTitle: 'More help with organic bags',
    reading: [
      { href: '/blogs/gots-vs-oeko-tex-cotton-bags-seeds', label: 'GOTS or OEKO-TEX: which one you need' },
      { href: '/blogs/cotton-seed-bags-organic-farming-guide', label: 'Cotton bags for organic farms' },
      { href: '/blogs/importing-cotton-bags-seeds-uk-customs', label: 'Importing cotton bags into the UK' },
      { href: '/cotton-bags-europe', label: 'Selling in Europe? Start here' },
    ],
    intro: [
      'Organic cotton is grown without synthetic pesticides or genetically modified seed, and GOTS also controls how the fabric is spun, woven and finished. No chlorine bleach is used. If you sell organic seed, a certified bag lets the packaging support the claim on your label instead of weakening it.',
      'We source GOTS (Global Organic Textile Standard) certified cotton through certified supply partners in Gujarat, and the Transaction Certificate comes with your order. Bags can be stitched with organic cotton thread, closed with a cotton drawstring or tie and packed without plastic.',
    ],
    specs: [
      { label: 'Cotton Standard', value: 'GOTS certified organic cotton (certificate provided)' },
      { label: 'Fabric Weight', value: '120 GSM to 300 GSM' },
      { label: 'Bleaching', value: 'None - natural undyed or hydrogen peroxide whitened only' },
      { label: 'Dyes', value: 'GOTS approved low-impact dyes only (when colour required)' },
      { label: 'Thread', value: 'Organic cotton thread (GOTS certified)' },
      { label: 'Closure Options', value: 'Natural cotton drawstring, jute tie, or fold-top with label' },
      { label: 'Bag Styles', value: 'Flat pouch, drawstring, gusseted sack, pillow bag' },
      { label: 'Size Range', value: 'Custom: 3"x4" mini pouches to 18"x28" bulk sacks' },
      { label: 'Certifications', value: 'GOTS through certified supply partners, OEKO-TEX Standard 100 on request' },
      { label: 'MOQ', value: '5,000 units per specification' },
      { label: 'Production Time', value: '18 to 24 working days from approved sample' },
    ],
    benefits: [
      { title: 'GOTS Certified Supply Chain', body: 'GOTS follows the cotton from the fibre to the fabric and the finished textile. The Transaction Certificate (TC) names your order, so you have written proof when a retailer or auditor asks about the organic claim.' },
      { title: 'Supports Organic Farm Compliance', body: 'Certifiers want to know that storage bags do not bring banned substances into contact with organic seed. An undyed GOTS bag makes that easy to show. Rules differ between USDA, EU and UK organic schemes, so confirm with your own certifier first.' },
      { title: 'Packed Without Plastic', body: 'Ask for plastic-free packing and we will ship the bags in kraft cartons with paper tape. Cotton absorbs damp at sea, so we can add a paper liner inside the carton for longer routes.' },
      { title: 'Breaks Down Naturally', body: 'Plain undyed cotton breaks down in active compost over a few months. Prints, labels and thread can take longer, so keep the design simple if you want customers to compost the bag.' },
    ],
    applications: [
      'USDA NOP and EU organic certified farm seed storage',
      'Organic and biodynamic seed brand retail packaging',
      'Seed library and community seed exchange programmes',
      'Zero-waste retail and plastic-free shop sourcing',
      'Sustainable gift and lifestyle brand packaging',
      'Herb, spice, and botanical product packaging',
    ],
    faqs: [
      {
        q: 'What does GOTS certification mean for seed bags?',
        a: 'GOTS (Global Organic Textile Standard) certification means the cotton fibre is certified organic at farm level, and every processing step from ginning to spinning, weaving, stitching, and finishing uses approved chemical inputs and social compliance standards. A Transaction Certificate (TC) from our GOTS certified supply partner is provided with each organic order.',
      },
      {
        q: 'Are undyed organic cotton bags safe for direct seed contact?',
        a: 'Yes. Undyed, unbleached organic cotton has no dye or chlorine bleach that could touch the seed. If you want a whiter bag, hydrogen peroxide is used, which breaks down into water and oxygen.',
      },
      {
        q: 'Can I use these bags inside a certified organic operation without losing my certification?',
        a: 'In most cases yes, but your certifier decides. GOTS is a textile standard and is separate from USDA, EU and UK farm certification. Keep the Transaction Certificate and show it to your certifier before you start using the bags.',
      },
      {
        q: 'Do organic cotton bags cost more than standard cotton bags?',
        a: 'GOTS certified organic cotton commands a premium over conventional cotton due to certification costs and organic fibre pricing. If you only need proof that the bag is free from harmful substances, OEKO-TEX fabric costs less than GOTS.',
      },
      {
        q: 'Can organic cotton bags be custom printed without losing GOTS certification?',
        a: 'Only if the ink is approved under GOTS and the printing is also done in a GOTS certified unit. Otherwise the fabric is certified but the finished printed bag is not. Tell us which claim you need before you order and we will confirm in writing what the certificate will cover.',
      },
      {
        q: 'How should organic cotton seed bags be stored before use?',
        a: 'Store in a cool, dry environment away from direct sunlight and moisture. Natural cotton can absorb ambient humidity, so airtight kraft or cardboard outer packaging (as supplied) helps maintain bag quality before use. Avoid storing near strong odours as cotton fibres can absorb smells.',
      },
    ],
  },

  'custom-printed': {
    ctaTitle: 'Ready to Order Custom Printed Cotton Bags for Seeds?',
    title: 'Custom Printed Cotton Bags for Seeds from India | Whizzpack',
    description: 'Custom printed cotton bags for seed brands: screen print, Pantone matching, OEKO-TEX compliant inks. Made in Rajkot, India. MOQ 5,000 units.',
    h1: 'Custom Printed Cotton Bags for Seeds',
    subtitle: 'Cotton bags with your logo for seed companies: 1 to 4 colour screen printing, Pantone matching and OEKO-TEX compliant inks, made in Rajkot, India',
    tag: 'Custom Printed',
    image: '/cotton-bags/branded-bag.webp',
    imageAlt: 'White cotton seed sack printed with a two colour logo on the front',
    overviewTitle: 'Your brand on a bag people keep',
    benefitsTitle: 'What to expect from the print',
    applicationsTitle: 'What buyers print bags for',
    applicationsText: 'Seed brands use them on the shelf. Others use the same bags for gifts, kits and events.',
    sampleTitle: 'What to check on your printed sample',
    sampleChecks: [
      { title: 'Small text.', body: 'Cotton threads blur fine lines. Read every word at arm\'s length, above all the variety name and weight.' },
      { title: 'Colour on cotton.', body: 'Natural cotton is cream, not white, so light colours look duller. Compare it with your Pantone book in daylight.' },
      { title: 'Rubbing and washing.', body: 'Rub the print with a damp white cloth, then wash one bag and look again.' },
      { title: 'Position.', body: 'Fill the bag and pull the cord. The logo should still sit in the middle and not disappear into the folds.' },
    ],
    quoteNeeds: 'Send the bag size, fabric weight, number of print colours, one or two sides, your artwork file, quantity and destination port.',
    readingTitle: 'More help with printed bags',
    reading: [
      { href: '/blogs/custom-printed-cotton-seed-bags-retail-brands', label: 'Printed seed bags for retail brands' },
      { href: '/blogs/cotton-bags-seed-kits-garden-gift-brands', label: 'Bags for seed kits and garden gifts' },
      { href: '/blogs/sample-order-cotton-bags-seeds-india', label: 'How to order and check samples' },
      { href: '/blogs/cotton-seed-bags-garden-centers-seed-companies', label: 'What garden centres ask for' },
    ],
    intro: [
      'A printed cotton bag tells the customer who you are on the shelf, then stays in the kitchen or the shed long after the seed is planted. A one colour logo on natural muslin is the simplest choice. Multi-colour screen print suits retail pouches, and embroidery on canvas suits gift lines.',
      'Screen and rubber printing use water-based, OEKO-TEX compliant inks with no PVC. Heat transfer can show very fine detail, but it adds a thin plastic film, so skip it if you want a plastic-free bag. For every new design you approve a digital proof and a printed sample before production starts.',
    ],
    specs: [
      { label: 'Print Methods', value: 'Screen print, rubber stamp, heat transfer, embroidery' },
      { label: 'Colours (Screen)', value: '1 to 4 colours; Pantone matched' },
      { label: 'Embroidery', value: 'Up to 8 thread colours; all stitch types' },
      { label: 'Ink Type', value: 'Water-based, OEKO-TEX compliant (no PVC or plastisol)' },
      { label: 'Print Area', value: 'Single side or double side; full wrap on request' },
      { label: 'Fabric Weight', value: '120 GSM to 400 GSM cotton or organic cotton' },
      { label: 'Bag Styles', value: 'Drawstring, flat pouch, tote, gusseted sack' },
      { label: 'Minimum Artwork Size', value: '5mm stroke / 10pt text (screen); 3mm (embroidery)' },
      { label: 'Certifications', value: 'OEKO-TEX Standard 100 and GOTS certified cotton on request' },
      { label: 'MOQ', value: '5,000 units per design' },
      { label: 'Production Time', value: '18 to 24 working days from artwork approval' },
    ],
    benefits: [
      { title: 'Eco-Friendly Water-Based Inks', body: 'Screen and rubber prints use water-based inks that are OEKO-TEX Standard 100 compliant, with no plastisol, PVC or phthalates. The print stays soft and the bag can still be washed and reused.' },
      { title: 'Consistent Pantone Colour Matching', body: 'Cotton soaks up ink, so a colour looks different on fabric than on paper. We mix to your Pantone reference, print a sample on your actual fabric and use the sample you approve as the standard for the full order.' },
      { title: 'Embroidery for Premium Positioning', body: 'Embroidery on heavy canvas feels more expensive than print and does not fade. We offer chain stitch, satin stitch, and fill stitch embroidery in up to 8 thread colours. Digitised embroidery files are prepared in-house at no charge for orders above MOQ.' },
      { title: 'Flexible Base Materials', body: 'Custom printing is available across all our cotton bag bases: standard cotton muslin, canvas, organic cotton (GOTS certified), jute-cotton blends, and recycled cotton. You can use the same artwork on different bags in your range.' },
    ],
    applications: [
      'Branded retail seed packet and garden centre display',
      'Subscription box inserts and e-commerce gifting',
      'Corporate branded merchandise and events',
      'Seed brand seasonal promotional packaging',
      'Organic herb and spice retail pouches',
      'Sustainable brand premium packaging',
    ],
    faqs: [
      {
        q: 'What file format should I send for my artwork?',
        a: 'For screen printing, provide Adobe Illustrator (.ai) or PDF vector files with fonts outlined. For embroidery, provide high-resolution raster files (300 DPI PNG or TIFF) - our digitising team will convert artwork to embroidery format. For heat transfer, provide vector or high-res raster at actual print size.',
      },
      {
        q: 'Can you print on both sides of a cotton seed bag?',
        a: 'Yes. Double-sided screen printing is available at additional cost. The second side is printed after the first side is fully cured. For drawstring bags, we print on the front face before bag assembly, then assemble and stitch to avoid ink cracking at seams.',
      },
      {
        q: 'Are the inks safe for seed storage?',
        a: 'Our water-based inks are OEKO-TEX Standard 100 compliant, meaning they are tested and confirmed safe for contact with skin and general textile use. For direct seed contact applications, we recommend printing on the outer surface only and using an unlined or food-grade inner liner.',
      },
      {
        q: 'Can I get a pre-production sample before full production?',
        a: 'Yes, pre-production printed samples are standard for all new designs. Samples are printed using actual production screens and inks, not digital mock-ups. We confirm the sample date with your quote. Production begins only after you approve it in writing, and then takes 18 to 24 working days.',
      },
      {
        q: 'What is the minimum number of colours in a design?',
        a: 'There is no minimum - single colour prints are the most cost-effective option and are popular for simple logo or text designs on natural cotton bags. Each additional colour requires a separate screen and adds to setup cost, so we recommend limiting designs to 2-3 colours where possible for cost efficiency at MOQ.',
      },
      {
        q: 'Can custom printed bags be made with organic cotton?',
        a: 'Yes, we can print on GOTS certified cotton fabric. The Transaction Certificate covers the fabric. If you want to call the finished printed bag GOTS certified, the printing step has to be certified too, so tell us before you order and we will confirm what is possible.',
      },
    ],
  },
};

function CheckIcon() {
  return (
    <span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:22,height:22,borderRadius:'50%',background:'#1A6B3A',flexShrink:0,marginTop:2}}>
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><polyline points="2,6 5,9 10,3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </span>
  );
}

export default function CottonSeedBagVariant({ navHtml, footerHtml, page, slug }) {
  const canonical = `https://www.whizzpack.in/cotton-seed-bags/${slug}`;

  const schema = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.whizzpack.in/" },
        { "@type": "ListItem", "position": 2, "name": "Cotton Bags for Seeds", "item": "https://www.whizzpack.in/cotton-seed-bags" },
        { "@type": "ListItem", "position": 3, "name": page.tag, "item": canonical },
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Cotton bag manufacturing",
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
      ogImage="https://www.whizzpack.in/share/cotton-seed-bags.jpg"
      schema={schema}
      navHtml={navHtml}
      footerHtml={footerHtml}
    >
      <style>{`
        .vp-hero{background:linear-gradient(135deg,#0F1F4B 0%,#1a3268 100%);padding:96px 0 64px;position:relative;overflow:hidden}
        .vp-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 60% 40%,rgba(26,107,58,.18),transparent 70%)}
        .vp-hero .wrap{max-width:1100px;margin:0 auto;padding:0 24px;position:relative}
        .vp-breadcrumb{display:flex;align-items:center;gap:8px;font-size:.8rem;color:rgba(255,255,255,.55);margin-bottom:20px;flex-wrap:wrap}
        .vp-breadcrumb a{color:rgba(255,255,255,.55);text-decoration:none}.vp-breadcrumb a:hover{color:#4ade80}
        .vp-breadcrumb span{color:rgba(255,255,255,.35)}
        .vp-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#4ade80;background:rgba(26,107,58,.2);border:1px solid rgba(26,107,58,.4);padding:5px 14px;border-radius:100px;margin-bottom:14px}
        .vp-hero h1{font-size:clamp(1.9rem,4.5vw,2.9rem);font-weight:900;color:#fff;margin:0 0 16px;line-height:1.18;max-width:720px}
        .vp-hero p{font-size:1.05rem;color:rgba(255,255,255,.72);max-width:680px;line-height:1.72;margin:0 0 32px}
        .vp-cta-group{display:flex;gap:14px;flex-wrap:wrap}
        .vp-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:10px;font-weight:700;font-size:.95rem;text-decoration:none;transition:transform .2s,box-shadow .2s}
        .vp-btn:hover{transform:translateY(-2px)}
        .vp-btn-primary{background:#1A6B3A;color:#fff;box-shadow:0 6px 20px rgba(26,107,58,.4)}
        .vp-btn-ghost{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25)}

        .vp-section{padding:72px 0}
        .vp-section:nth-child(odd){background:#f7f8fb}
        .vp-section .wrap{max-width:1100px;margin:0 auto;padding:0 24px}
        .vp-section-tag{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#1A6B3A;background:rgba(26,107,58,.08);border:1px solid rgba(26,107,58,.22);padding:4px 12px;border-radius:100px;margin-bottom:12px}
        .vp-section h2{font-size:clamp(1.5rem,3vw,2rem);font-weight:800;color:#0F1F4B;margin:0 0 16px;line-height:1.25}
        .vp-section > .wrap > p{font-size:1rem;color:#555;line-height:1.75;margin-bottom:14px;max-width:820px}

        .vp-intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
        @media(max-width:860px){.vp-intro-grid{grid-template-columns:1fr}}
        .vp-intro-img{border-radius:16px;overflow:hidden;box-shadow:0 20px 50px rgba(15,31,75,.15)}
        .vp-intro-img img{width:100%;height:440px;object-fit:contain;display:block;background:#fff}
        @media(max-width:860px){.vp-intro-img img{height:320px}}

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

        .vp-cta-section{background:linear-gradient(135deg,#0a2d1a 0%,#1A6B3A 100%);padding:72px 0;text-align:center;position:relative;overflow:hidden}
        .vp-cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,rgba(255,255,255,.08),transparent 70%)}
        .vp-cta-section .wrap{position:relative;max-width:720px;margin:0 auto;padding:0 24px}
        .vp-cta-section h2{font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:900;color:#fff;margin:0 0 14px}
        .vp-cta-section p{font-size:1rem;color:rgba(255,255,255,.8);margin:0 0 32px;line-height:1.7}
        .vp-btn-cta{background:#fff;color:#1A6B3A;box-shadow:0 6px 20px rgba(0,0,0,.15)}
        .vp-related{margin-top:40px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
        .vp-related-link{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:rgba(255,255,255,.85);padding:9px 20px;border-radius:8px;font-size:.85rem;font-weight:600;text-decoration:none;transition:background .2s}
        .vp-related-link:hover{background:rgba(255,255,255,.22)}
      `}</style>
      <ProductGuideStyles />

      {/* Hero */}
      <section className="vp-hero">
        <div className="wrap">
          <nav className="vp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/cotton-seed-bags">Cotton Bags for Seeds</Link><span>/</span>
            <span style={{color:'rgba(255,255,255,.8)'}}>{page.tag}</span>
          </nav>
          <div className="vp-tag">{page.tag}</div>
          <h1>{page.h1}</h1>
          <p>{page.subtitle}</p>
          <div className="vp-cta-group">
            <a href="/#contact" className="vp-btn vp-btn-primary">Get a Free Quote</a>
            <Link href="/cotton-seed-bags" className="vp-btn vp-btn-ghost">All Cotton Bags for Seeds</Link>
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
          <p>Standard specifications for reference. All parameters are customisable - contact our team to discuss your exact requirements.</p>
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

      <SampleAndOrder page={page} productionTime="18 to 24 working days" />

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
            Send us your bag details and we will reply within 24 hours with a quote and a free sample offer. OEKO-TEX fabric and GOTS certified cotton are available on request.
          </p>
          <a href="/#contact" className="vp-btn vp-btn-cta" style={{display:'inline-flex',margin:'0 auto'}}>Request a Quote</a>
          <div className="vp-related">
            <Link href="/cotton-seed-bags" className="vp-related-link">All Cotton Bags for Seeds</Link>
            <Link href="/cotton-tote-bags" className="vp-related-link">Cotton Tote Bags</Link>
            <Link href="/cotton-dust-bags" className="vp-related-link">Dust Bags and Pouches</Link>
            <Link href="/corrugated-boxes" className="vp-related-link">Corrugated Boxes</Link>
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
