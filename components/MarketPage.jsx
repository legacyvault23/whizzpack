import Layout from './Layout';

const SITE = 'https://www.whizzpack.in';

const CSS = `
.mk-hero{background:linear-gradient(135deg,#0F1F4B 0%,#1a3268 100%);padding:112px 0 60px}
.mk-w{max-width:1100px;margin:0 auto;padding:0 24px}
.mk-crumb{display:flex;gap:8px;font-size:.8rem;color:rgba(255,255,255,.6);margin-bottom:20px;flex-wrap:wrap}
.mk-crumb a{color:rgba(255,255,255,.75);text-decoration:none}
.mk-hero h1{font-size:clamp(1.9rem,4.5vw,2.9rem);font-weight:900;color:#fff;margin:0 0 16px;line-height:1.18;max-width:760px}
.mk-hero p{font-size:1.05rem;color:rgba(255,255,255,.8);max-width:700px;line-height:1.72;margin:0 0 30px}
.mk-btns{display:flex;gap:14px;flex-wrap:wrap}
.mk-btn{display:inline-flex;align-items:center;padding:13px 26px;border-radius:10px;font-weight:700;font-size:.95rem;text-decoration:none;background:#F05A28;color:#fff}
.mk-btn.ghost{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3)}
.mk-sec{padding:64px 0;background:#fff}
.mk-sec:nth-of-type(even){background:#f7f8fb}
.mk-sec h2{font-size:clamp(1.5rem,3vw,2rem);font-weight:800;color:#0F1F4B;margin:0 0 16px;line-height:1.25}
.mk-sec h3{font-size:1.02rem;font-weight:800;color:#0F1F4B;margin:0 0 8px}
.mk-sec p,.mk-sec li{font-size:1rem;color:#4b5563;line-height:1.75}
.mk-sec p{margin:0 0 14px;max-width:820px}
.mk-sec ul,.mk-sec ol{margin:0 0 16px;padding-left:22px;max-width:800px}
.mk-sec li{margin-bottom:8px}
.mk-sec p a,.mk-sec li a,.mk-tbl a{color:#c2410c;font-weight:600}
.mk-intro{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:52px;align-items:center}
.mk-intro img{width:100%;height:auto;max-height:420px;object-fit:cover;border-radius:16px;display:block}
.mk-scroll{overflow-x:auto;margin:22px 0 12px;border-radius:12px;box-shadow:0 4px 20px rgba(15,31,75,.08)}
.mk-tbl{width:100%;border-collapse:collapse;background:#fff}
.mk-tbl th{background:#0F1F4B;color:#fff;text-align:left;padding:12px 16px;font-size:.86rem;font-weight:700}
.mk-tbl td{padding:12px 16px;font-size:.92rem;color:#4b5563;border-bottom:1px solid #eaecf0;line-height:1.55;vertical-align:top}
.mk-tbl td:first-child{font-weight:700;color:#0F1F4B}
.mk-tbl tr:last-child td{border-bottom:none}
.mk-sec p.mk-src{font-size:.82rem;color:#6b7280}
.mk-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:24px}
.mk-card{background:#fff;border:1px solid #e4e9f0;border-radius:14px;padding:24px}
.mk-card p{font-size:.93rem;margin:0}
.mk-faq{border-bottom:1px solid #e4e9f0;padding:20px 0}
.mk-faq p{margin:0}
.mk-cta{background:#0F1F4B;padding:64px 0;text-align:center}
.mk-cta h2{font-size:clamp(1.6rem,3.5vw,2.2rem);font-weight:900;color:#fff;margin:0 0 12px}
.mk-cta p{color:rgba(255,255,255,.8);line-height:1.7;margin:0 auto 26px;max-width:620px}
.mk-rel{margin-top:30px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.mk-rel a{border:1px solid rgba(255,255,255,.3);color:#fff;padding:9px 18px;border-radius:8px;font-size:.86rem;font-weight:600;text-decoration:none}
@media(max-width:860px){.mk-intro{grid-template-columns:minmax(0,1fr);gap:28px}}
@media(max-width:640px){.mk-cards{grid-template-columns:minmax(0,1fr)}.mk-sec{padding:48px 0}.mk-tbl td,.mk-tbl th{padding:10px 12px;font-size:.84rem}}
`;

export function Section({ title, children }) {
  return (
    <section className="mk-sec">
      <div className="mk-w">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Table({ head, rows }) {
  return (
    <div className="mk-scroll">
      <table className="mk-tbl">
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export function Cards({ items }) {
  return (
    <div className="mk-cards">
      {items.map((c) => (
        <div className="mk-card" key={c.title}><h3>{c.title}</h3><p>{c.body}</p></div>
      ))}
    </div>
  );
}

export default function MarketPage({
  slug, crumb, title, description, h1, subtitle, image, imageAlt, imageWidth, imageHeight,
  introTitle, intro, children, faqs, ctaTitle, ctaText, quoteHref, related, product, navHtml, footerHtml,
}) {
  const canonical = `${SITE}/${slug}`;
  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: h1,
      description,
      about: product,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <Layout
      title={title}
      description={description}
      canonical={canonical}
      ogImage={`${SITE}${image}`}
      schema={JSON.stringify(graph)}
      navHtml={navHtml}
      footerHtml={footerHtml}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mk-hero">
        <div className="mk-w">
          <nav className="mk-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>{crumb}</span></nav>
          <h1>{h1}</h1>
          <p>{subtitle}</p>
          <div className="mk-btns">
            <a href={quoteHref} className="mk-btn">Get a Quote</a>
            <a href="#details" className="mk-btn ghost">See the Details</a>
          </div>
        </div>
      </div>

      <section className="mk-sec" id="details">
        <div className="mk-w mk-intro">
          <div>
            <h2>{introTitle}</h2>
            {intro.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <img src={image} alt={imageAlt} width={imageWidth} height={imageHeight} />
        </div>
      </section>

      {children}

      <Section title="Common Questions">
        {faqs.map((f) => (
          <div className="mk-faq" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
        ))}
      </Section>

      <div className="mk-cta">
        <div className="mk-w">
          <h2>{ctaTitle}</h2>
          <p>{ctaText}</p>
          <a href={quoteHref} className="mk-btn">Get a Quote</a>
          <div className="mk-rel">
            {related.map((r) => <a href={r.href} key={r.href}>{r.label}</a>)}
          </div>
        </div>
      </div>
    </Layout>
  );
}
