import fs from 'fs';
import path from 'path';
import MarketPage, { Section, Table, Cards } from '../components/MarketPage';

const FAQS = [
  { q: 'Is there import duty on Indian packaging in Australia?', a: 'No, if the goods qualify as Indian origin under the trade agreement between the two countries. Since 1 January 2026 all Australian tariff lines are duty free for qualifying Indian goods. Cotton packing bags are duty free from any country. GST of 10% still applies to the import.' },
  { q: 'What do I need to claim the duty-free rate on boxes?', a: 'A certificate of origin issued in India for that shipment. Without it, corrugated boxes pay the general 5% rate. Ask for the certificate when you place the order, not after the goods have sailed.' },
  { q: 'Do the Australian illegal logging rules cover cardboard boxes?', a: 'Yes. Cartons and boxes under heading 4819 are regulated timber products, so the importer needs a due diligence process. Boxes made entirely from recycled material are exempt, and so are regulated products worth A$1,000 or less in a consignment.' },
  { q: 'Can boxes and cotton bags share one container?', a: 'Yes. Both are made at our Rajkot factory, so they can be packed together. The minimum is 5,000 units for each size.' },
];

export default function PackagingAustralia(props) {
  return (
    <MarketPage
      {...props}
      slug="packaging-australia"
      crumb="Packaging for Australia"
      title="Corrugated Boxes & Cotton Bags for Australia | Whizzpack"
      description="Import corrugated boxes and cotton bags from India to Australia duty free. Duty, certificate of origin and timber rules explained. MOQ 5,000 units."
      h1="Corrugated Boxes and Cotton Bags for Australia"
      subtitle="Made in Rajkot, India, and shipped to Australian importers. This page covers duty, origin paperwork, timber rules and how to order."
      image="/gallery-box-rsc.webp"
      imageAlt="Brown corrugated shipping box made by Whizzpack"
      imageWidth="600"
      imageHeight="600"
      introTitle="A Second Source Beside China"
      intro={[
        'Australia imported US$132 million of corrugated boxes in 2025, and China supplied 88% of them. India supplied under 1%, but its sales grew 23% in the first ten months of 2026.',
        'Cotton packing bags are the opposite. India is already the main supplier, with 73% of Australian imports in 2025. We make both products in one factory, so one supplier can cover your boxes and your bags.',
      ]}
      faqs={FAQS}
      ctaTitle="Get a Quote for Delivery to Australia"
      ctaText="Send the sizes, quantities and your nearest port. We reply within 24 hours and confirm the sailing time with the quote."
      quoteHref="/?product=boxes#contact"
      related={[
        { href: '/corrugated-boxes', label: 'Corrugated Boxes' },
        { href: '/cotton-dust-bags', label: 'Cotton Dust Bags and Pouches' },
        { href: '/cotton-seed-bags', label: 'Cotton Bags for Seeds' },
        { href: '/pizza-boxes', label: 'Pizza Boxes' },
      ]}
      product={{ '@type': 'Thing', name: 'Corrugated boxes and cotton bags from India for Australian importers' }}
    >
      <Section title="Duty on Boxes and Bags from India">
        <Table
          head={['Product', 'Australian code', 'General duty', 'Indian origin']}
          rows={[
            ['Corrugated boxes', '4819.10.00', '5%', 'Free with a certificate of origin'],
            ['Cotton packing bags', '6305.20.00', 'Free', 'Free'],
          ]}
        />
        <p>GST of 10% applies on top, along with your broker and port charges. China also has a free trade agreement with Australia, so duty alone is rarely the reason to change supplier. Compare the delivered price, the minimum order and the lead time.</p>
        <p className="mk-src">Sources: Australian Border Force <a href="https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-3/section-x/chapter-48" rel="noopener" target="_blank">Chapter 48</a> and <a href="https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-3/section-xi/chapter-63" rel="noopener" target="_blank">Chapter 63</a>, and <a href="https://www.theindiansun.com.au/2026/01/04/all-tariffs-gone-australia-goes-duty-free-for-india/" rel="noopener" target="_blank">The Indian Sun</a> on the January 2026 change.</p>
      </Section>

      <Section title="What Australian Importers Paid in 2025">
        <p>Average import value of corrugated boxes per kilogram, by supplying country:</p>
        <Table
          head={['Supplier', 'Average per kg', 'Note']}
          rows={[
            ['United States', 'US$3.82', 'Small volumes'],
            ['China', 'US$2.55', '88% of imports by value'],
            ['India', 'US$2.40', 'Under 1% of imports by value'],
            ['Malaysia', 'US$1.82', ''],
            ['Vietnam', 'US$1.40', ''],
            ['Indonesia', 'US$0.97', ''],
          ]}
        />
        <p>These averages mix printed retail boxes with plain cartons, so use them as a guide only. If you buy plain cartons in very large volumes, Vietnam and Indonesia are worth comparing too. We suit printed, custom-size and mixed orders.</p>
        <p className="mk-src">Source: Australian import data for code 481910 reported to <a href="https://comtradeplus.un.org/" rel="noopener" target="_blank">UN Comtrade</a>, full year 2025.</p>
      </Section>

      <Section title="Timber Rules for Cardboard Boxes">
        <p>Australia treats paper cartons and boxes as regulated timber products. The importer must have a written due diligence process and must check the risk that the fibre was logged illegally. Collect this from any box supplier:</p>
        <ul>
          <li>The product description and code, the quantity and the supplier details.</li>
          <li>The type of fibre, and the country where the wood was harvested.</li>
          <li>The recycled share of the board. Boxes made entirely from recycled material are exempt.</li>
          <li>Any forest certification documents that apply to the board.</li>
        </ul>
        <p>Our board comes from Indian mills. Tell us at quote stage that the order is for Australia, so we can ask the mill for the fibre details before production starts.</p>
        <p className="mk-src">Sources: <a href="https://www.agriculture.gov.au/agriculture-land/forestry/policies/illegal-logging/regulated-timber-products" rel="noopener" target="_blank">Department of Agriculture, Fisheries and Forestry</a> and the <a href="https://www.legislation.gov.au/F2024L01758/latest/text" rel="noopener" target="_blank">Illegal Logging Prohibition Rules 2024</a>.</p>
      </Section>

      <Section title="What You Can Order">
        <Cards items={[
          { title: 'Shipping cartons', body: 'Regular slotted cartons in 3-ply, 5-ply and 7-ply board, plain or printed, in custom sizes.' },
          { title: 'Die-cut and printed boxes', body: 'Mailer boxes, retail boxes and pizza boxes, with one-colour or full-colour print.' },
          { title: 'Cotton pouches and dust bags', body: 'Drawstring bags for food, gifts, fashion and homewares, in standard or custom sizes.' },
          { title: 'Cotton sacks', body: 'Heavier sewn sacks for seed, grain and geological samples, with an optional inner liner.' },
        ]} />
        <p style={{ marginTop: 24 }}>The minimum order is 5,000 units per size. Goods leave from Mundra or Nhava Sheva port. If the cargo is on wooden pallets, they must be treated and stamped to the ISPM 15 standard before entering Australia.</p>
        <p>Buying sample bags for mining or soil work? Read our guide to <a href="/blogs/cotton-bags-geological-soil-sampling-oven-drying">cotton bags for geological sampling</a>.</p>
      </Section>
    </MarketPage>
  );
}

export async function getStaticProps() {
  const read = (f) => fs.readFileSync(path.join(process.cwd(), 'page-content', f), 'utf8');
  return { props: { navHtml: read('nav-sub.html'), footerHtml: read('footer.html') } };
}
