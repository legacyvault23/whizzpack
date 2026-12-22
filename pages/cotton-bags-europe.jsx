import fs from 'fs';
import path from 'path';
import MarketPage, { Section, Table, Cards } from '../components/MarketPage';

const FAQS = [
  { q: 'How much import duty do cotton bags from India pay in the EU?', a: 'In December 2026 the standard rate for woven cotton packing bags (code 6305 20 00) is 7.2%. Bags of Indian origin qualify for a lower 5.7% under the EU preference scheme when the shipment has the right origin statement. New scheme rules start on 1 January 2027, so confirm the rate before you order. Import VAT is added at your national rate.' },
  { q: 'Will the EU and India trade agreement remove this duty?', a: 'It is expected to. The agreement was signed on 16 December 2026 and is reported to make Indian textiles duty free from the day it takes effect. It is not in force yet and there is no official start date, so plan 2027 orders on the current rate.' },
  { q: 'Do cotton bags count as packaging under the new EU rules?', a: 'A cotton bag used to hold, protect or present a product you sell is usually packaging. A bag you sell as a product by itself usually is not. Your compliance adviser should make the final decision for your product.' },
  { q: 'What is the minimum order for European buyers?', a: '5,000 bags per size and specification, plain or printed. Several sizes can share one shipment.' },
];

export default function CottonBagsEurope(props) {
  return (
    <MarketPage
      {...props}
      slug="cotton-bags-europe"
      crumb="Cotton Bags for Europe"
      title="Cotton Bags from India for France & Europe | Whizzpack"
      description="Cotton packaging bags from India for buyers in France, Italy, Spain and the rest of Europe. EU duty, packaging rules and ordering explained. MOQ 5,000."
      h1="Cotton Packaging Bags for France and Europe"
      subtitle="Printed and plain cotton bags made in Rajkot, India, with the duty rate, packaging rules and paperwork that European importers need to plan for."
      image="/cotton-bags/branded-bag.webp"
      imageAlt="White cotton packaging sack with a printed Whizzpack design"
      imageWidth="600"
      imageHeight="600"
      introTitle="France Is the Largest Buyer of Indian Cotton Packing Bags"
      intro={[
        'India exported US$51.6 million of cotton packing bags in 2025. France took US$19.4 million of that, which is more than any other country and about 38% of the total.',
        'We make drawstring pouches, dust bags, flat bags and sewn sacks for brands, food companies and packaging distributors. Sizes are in centimetres, and custom sizes are made to order.',
      ]}
      faqs={FAQS}
      ctaTitle="Get a Quote for Delivery to Europe"
      ctaText="Send the bag size, fabric, print, quantity and destination port. We reply within 24 hours."
      quoteHref="/?product=cotton#contact"
      related={[
        { href: '/cotton-dust-bags', label: 'Cotton Dust Bags and Pouches' },
        { href: '/cotton-seed-bags', label: 'Cotton Bags for Seeds' },
        { href: '/blogs/gots-vs-oeko-tex-cotton-bags-seeds', label: 'GOTS and OEKO-TEX Compared' },
        { href: '/corrugated-boxes', label: 'Corrugated Boxes' },
      ]}
      product={{ '@type': 'Thing', name: 'Cotton packaging bags from India for European importers' }}
    >
      <Section title="Where in Europe the Bags Go">
        <p>Demand is moving. Shipments to France fell in 2026 while shipments to Italy almost doubled.</p>
        <Table
          head={['Country', 'Jan to Oct 2025', 'Jan to Oct 2026', 'Change']}
          rows={[
            ['France', 'US$16.11m', 'US$13.89m', '-14%'],
            ['Italy', 'US$2.20m', 'US$4.35m', '+98%'],
            ['Spain', 'US$2.47m', 'US$2.54m', '+3%'],
            ['Netherlands', 'US$1.61m', 'US$1.62m', '+1%'],
            ['Germany', 'US$0.67m', 'US$0.47m', '-30%'],
          ]}
        />
        <p className="mk-src">Exports from India under code 630520, all exporters. Source: <a href="https://tradestat.commerce.gov.in/" rel="noopener" target="_blank">Department of Commerce, Government of India</a>, October 2026 data.</p>
      </Section>

      <Section title="EU Import Duty on Indian Cotton Bags">
        <Table
          head={['Situation', 'Duty', 'What you need']}
          rows={[
            ['Standard rate, code 6305 20 00', '7.2%', 'Normal customs declaration'],
            ['Indian origin, EU preference scheme (GSP)', '5.7%', 'A statement on origin from a registered exporter. Ask for it before the goods ship'],
            ['After the EU and India agreement takes effect', 'Reported to be 0%', 'Not in force yet. No official start date'],
          ]}
        />
        <p>Rates are as of December 2026. The preference scheme gets new rules on 1 January 2027. India stays on the list of countries covered, but check the rate for your code before you place an order.</p>
        <p className="mk-src">Sources: <a href="https://www.trade-tariff.service.gov.uk/xi/commodities/6305200090" rel="noopener" target="_blank">EU tariff rates as applied in Northern Ireland</a>, <a href="https://policy.trade.ec.europa.eu/development-and-sustainability/generalised-scheme-preferences_en" rel="noopener" target="_blank">European Commission on the preference scheme</a>, <a href="https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india/eu-india-agreements_en" rel="noopener" target="_blank">European Commission on the India agreement</a>, <a href="https://fashionunited.uk/news/business/india-and-eu-sign-landmark-free-trade-agreement-eliminating-duties-on-textiles-apparel-and-leather/2026121891908" rel="noopener" target="_blank">FashionUnited</a>.</p>
      </Section>

      <Section title="EU Packaging Rules Since August 2026">
        <p>The EU Packaging and Packaging Waste Regulation has applied since 12 August 2026. If your cotton bag counts as packaging, these points affect the order:</p>
        <Cards items={[
          { title: 'Who is responsible', body: 'If the bag carries your brand, you are likely to be treated as its manufacturer under the rules, even though we sew it. You then hold the EU declaration of conformity and the technical file.' },
          { title: 'Heavy metals', body: 'Lead, cadmium, mercury and hexavalent chromium together must not exceed 100 mg/kg in the packaging. This includes the print, the cord and the label.' },
          { title: 'Food contact', body: 'Packaging that touches food has limits on PFAS chemicals. Tell us at quote stage if the bag will touch food directly.' },
          { title: 'What to ask us for', body: 'Fabric weight, fibre content, dye and ink details, and test reports for the materials used. Ask with your first enquiry so the paperwork is planned with the order.' },
        ]} />
        <p className="mk-src" style={{ marginTop: 20 }}>Sources: <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng" rel="noopener" target="_blank">Regulation (EU) 2025/40</a>, <a href="https://www.bclplaw.com/en-US/events-insights-news/new-eu-packaging-rules-are-now-in-force-is-your-business-compliant.html" rel="noopener" target="_blank">BCLP on who counts as the manufacturer</a>. This is general information, not legal advice.</p>
      </Section>

      <Section title="What We Make for European Buyers">
        <Table
          head={['Bag', 'Typical use', 'Details']}
          rows={[
            ['Drawstring pouch', 'Cosmetics, jewellery, gifts, dry food', '100 to 160 GSM, one or two cords'],
            [<a href="/cotton-dust-bags" key="d">Dust bag</a>, 'Shoes, handbags, bed linen', '120 to 200 GSM, natural, bleached or dyed'],
            ['Sewn sack', 'Seeds, grain, flour, samples', 'Up to 400 GSM, open or sewn top, optional liner'],
            ['Organic cotton bag', 'Organic food and fashion brands', 'GOTS certified cotton on request'],
          ]}
        />
        <p>The minimum order is 5,000 bags per size. Production takes 18 to 24 working days after you approve the sample, and goods leave from Mundra or Nhava Sheva port.</p>
      </Section>
    </MarketPage>
  );
}

export async function getStaticProps() {
  const read = (f) => fs.readFileSync(path.join(process.cwd(), 'page-content', f), 'utf8');
  return { props: { navHtml: read('nav-sub.html'), footerHtml: read('footer.html') } };
}
