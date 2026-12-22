import fs from 'fs';
import path from 'path';
import MarketPage, { Section, Table, Cards } from '../components/MarketPage';

const FAQS = [
  { q: 'Which cotton bag sizes do you offer?', a: 'We make standard drawstring sizes from 4 x 6 inches to 20 x 30 inches, and we cut custom sizes to fit your product. Send us the product measurements if you are not sure of the bag size and we will work it out with you.' },
  { q: 'What is the minimum order?', a: '5,000 bags per size and specification, plain or printed.' },
  { q: 'Can we see a sample first?', a: 'Yes. We make a pre-production sample in your size, fabric and print. Bulk production starts only after you approve it in writing.' },
  { q: 'Will a dyed bag mark a light coloured product?', a: 'It can, if the dye is not fast to rubbing. For white or pale leather, use natural or bleached undyed cotton. If you need a dyed bag, test the approved sample against your product before you confirm the bulk order.' },
  { q: 'Can you print our logo and sew in a label?', a: 'Yes. Send your logo as a vector file and tell us the print position, the number of colours and any label you want sewn in. We show all of it on the sample.' },
];

export default function CottonDustBags(props) {
  return (
    <MarketPage
      {...props}
      slug="cotton-dust-bags"
      crumb="Cotton Dust Bags and Pouches"
      title="Custom Cotton Dust Bags & Pouches, Wholesale | Whizzpack"
      description="Custom cotton dust bags and drawstring pouches for handbags, shoes, jewellery, cosmetics and bedding. Made to your size in India. MOQ 5,000. Get a quote."
      h1="Cotton Dust Bags and Packaging Pouches"
      subtitle="Drawstring cotton bags for handbags, shoes, jewellery, cosmetics, bedding and gifts. Made to your size and printed with your logo at our factory in Rajkot, India."
      image="/cotton-bags/drawstring-bag.webp"
      imageAlt="Natural cotton drawstring pouch with a printed Whizzpack logo"
      imageWidth="600"
      imageHeight="600"
      introTitle="A Bag Your Customer Keeps"
      intro={[
        'A dust bag protects a product from scratches and dust in the box, then stays with the customer in the wardrobe or suitcase. That makes it one of the few pieces of packaging that is still seen months after the sale.',
        'We sew dust bags and pouches in natural, bleached or dyed cotton, from light muslin at 100 GSM to heavy canvas at 400 GSM. You choose the size, the fabric, the cord and the print. Standard sizes are available, and custom sizes are normal for us.',
      ]}
      faqs={FAQS}
      ctaTitle="Tell Us What the Bag Has to Hold"
      ctaText="Send the product measurements, the quantity and your logo. We reply within 24 hours with a size, a fabric suggestion and a quote."
      quoteHref="/?product=cotton#contact"
      related={[
        { href: '/cotton-seed-bags', label: 'Cotton Bags for Seeds' },
        { href: '/cotton-bags-europe', label: 'Cotton Bags for Europe' },
        { href: '/packaging-australia', label: 'Packaging for Australia' },
        { href: '/blogs/muslin-bags-wholesale-india', label: 'Muslin Bag Buying Guide' },
      ]}
      product={{ '@type': 'Thing', name: 'Custom cotton dust bags and drawstring pouches' }}
    >
      <Section title="Sizes and Fabrics by Product">
        <p>These are starting points. We cut the final size to your product.</p>
        <Table
          head={['Product', 'Starting size (flat)', 'Fabric weight', 'What matters most']}
          rows={[
            ['Jewellery and watches', '10 x 15 cm', '100 to 140 GSM', 'Soft surface, thin cord, tight stitching at the mouth'],
            ['Cosmetics and candles', '12 x 20 cm', '120 to 160 GSM', 'Print position that still shows when the bag is closed'],
            ['Shoes, one per bag', '20 x 38 cm', '120 to 160 GSM', 'Two bags per pair, so confirm whether you order in bags or pairs'],
            ['Shoes, one pair per bag', '35 x 42 cm', '140 to 180 GSM', 'Room for the heel without straining the seam'],
            ['Handbags and small leather goods', '45 x 40 cm', '140 to 200 GSM', 'Undyed fabric for pale leather, wide enough for the bag depth'],
            ['Bed linen and throws', '45 x 45 cm', '140 to 200 GSM', 'Flat or gusseted base so folded linen keeps its shape'],
          ]}
        />
      </Section>

      <Section title="How to Work Out Your Bag Size">
        <p>Most sizing mistakes come from measuring only the front of the product and forgetting its depth. Use this method:</p>
        <ol>
          <li><strong>Bag width</strong> = product width + product depth + 3 cm.</li>
          <li><strong>Bag height</strong> = product height + product depth + 5 cm. The extra height is what lets the drawstring close over the top.</li>
          <li>Add 2 to 3 cm to both if the product has handles, buckles or a rigid base.</li>
        </ol>
        <p><strong>Example:</strong> a handbag 30 cm wide, 12 cm deep and 22 cm high needs a bag about 45 cm wide and 39 cm high.</p>
        <p>Cotton can shrink when washed. If your customers will wash the bag, tell us before sampling so the fabric and size allow for it.</p>
      </Section>

      <Section title="Choices That Change the Look and the Cost">
        <Cards items={[
          { title: 'Fabric colour', body: 'Natural cotton has a cream tone with small seed flecks. Bleached cotton is white and gives a cleaner print. Dyed cotton matches a brand colour but needs a rub test.' },
          { title: 'Print', body: 'Screen printing suits one to three solid colours. Each colour needs its own screen, so a one-colour logo is the lowest-cost option.' },
          { title: 'Closure', body: 'One cord pulls from a single side. Two cords pull from both sides and close more evenly, which suits larger bags. Cord can be cotton, jute or recycled yarn.' },
          { title: 'Packing', body: 'Bags can be packed flat in bulk cartons or in counted bundles. Tell us your warehouse carton limit and we will plan around it.' },
        ]} />
      </Section>

      <Section title="Ordering and Delivery">
        <Table
          head={['Step', 'What to expect']}
          rows={[
            ['Minimum order', '5,000 bags per size and specification'],
            ['Sample', 'Made in your size, fabric and print before bulk production'],
            ['Production', '18 to 24 working days after sample approval'],
            ['Certified fabric', 'OEKO-TEX Standard 100 fabric, and GOTS organic cotton on request'],
            ['Boxes', <>We also make <a href="/corrugated-boxes/custom-printed">printed corrugated boxes</a>, so the bag and its outer box can ship together</>],
          ]}
        />
        <p>Duty depends on where you import. See our pages for <a href="/cotton-bags-europe">France and Europe</a> and <a href="/packaging-australia">Australia</a>, or the <a href="/blogs/uk-cotton-bag-imports-by-country-india-china">UK cotton bag import figures</a>. A dust bag sold with a product and a bag sold on its own can fall under different customs codes, so ask your customs broker to confirm the code.</p>
      </Section>
    </MarketPage>
  );
}

export async function getStaticProps() {
  const read = (f) => fs.readFileSync(path.join(process.cwd(), 'page-content', f), 'utf8');
  return { props: { navHtml: read('nav-sub.html'), footerHtml: read('footer.html') } };
}
