import Link from 'next/link';

// Shared buyer sections for the box and cotton bag type pages.
// The text that differs per product is passed in from each page.

export function ProductGuideStyles() {
  return (
    <style>{`
      .pg-scroll{overflow-x:auto;margin-top:28px;border-radius:12px;box-shadow:0 4px 20px rgba(15,31,75,.08)}
      .pg-table{width:100%;min-width:560px;border-collapse:collapse;background:#fff}
      .pg-table th{background:#0F1F4B;color:#fff;font-size:.85rem;font-weight:700;text-align:left;padding:13px 18px}
      .pg-table td{padding:13px 18px;font-size:.92rem;color:#444;line-height:1.6;border-bottom:1px solid #eaecf0;vertical-align:top}
      .pg-table td:first-child{font-weight:700;color:#0F1F4B}
      .pg-table tr:last-child td{border-bottom:none}
      .pg-note{font-size:.92rem;color:#555;line-height:1.7;margin-top:18px;max-width:820px}
      .pg-cols{display:grid;grid-template-columns:1fr 1fr;gap:48px}
      @media(max-width:860px){.pg-cols{grid-template-columns:1fr;gap:36px}}
      .pg-list{list-style:none;margin:20px 0 0;padding:0}
      .pg-list li{position:relative;padding:0 0 14px 28px;font-size:.95rem;color:#555;line-height:1.65}
      .pg-list li::before{content:'';position:absolute;left:2px;top:9px;width:9px;height:9px;border-radius:50%;background:#F05A28}
      .pg-list strong{color:#0F1F4B}
      .pg-links{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}
      @media(max-width:700px){.pg-links{grid-template-columns:1fr}}
      .pg-links a{display:block;background:#fff;border:1px solid #e4e9f0;border-radius:10px;padding:15px 18px;font-size:.92rem;font-weight:600;color:#0F1F4B;text-decoration:none;line-height:1.5}
      .pg-links a:hover{border-color:#F05A28;color:#F05A28}
    `}</style>
  );
}

export function GuideTable({ guide }) {
  return (
    <section className="vp-section">
      <div className="wrap">
        <div className="vp-section-tag">{guide.tag}</div>
        <h2>{guide.title}</h2>
        <p>{guide.text}</p>
        <div className="pg-scroll">
          <table className="pg-table">
            <thead><tr>{guide.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {guide.rows.map((row, i) => (
                <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        {guide.note && <p className="pg-note">{guide.note}</p>}
      </div>
    </section>
  );
}

export function SampleAndOrder({ page, productionTime }) {
  return (
    <section className="vp-section">
      <div className="wrap">
        <div className="pg-cols">
          <div>
            <div className="vp-section-tag">Free Sample</div>
            <h2>{page.sampleTitle}</h2>
            <ul className="pg-list">
              {page.sampleChecks.map((c, i) => <li key={i}><strong>{c.title}</strong> {c.body}</li>)}
            </ul>
          </div>
          <div>
            <div className="vp-section-tag">Order Terms</div>
            <h2>How an order works</h2>
            <ul className="pg-list">
              <li><strong>Tell us what you need.</strong> {page.quoteNeeds}</li>
              <li><strong>Minimum order:</strong> 5,000 units per size and design.</li>
              <li><strong>Production:</strong> {productionTime} after you approve the sample and artwork.</li>
              <li><strong>Payment:</strong> 50% in advance, 30% when all the work is done, and the last 20% before shipping.</li>
              <li><strong>Shipping:</strong> by sea from Mundra or Nhava Sheva (Mumbai). Sailing time changes with world shipping conditions, so you get the latest estimate for your port with the quote.</li>
              <li><strong>Papers you receive:</strong> commercial invoice, packing list, bill of lading and certificate of origin.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedReading({ title, links }) {
  return (
    <section className="vp-section">
      <div className="wrap">
        <div className="vp-section-tag">Read Next</div>
        <h2>{title}</h2>
        <div className="pg-links">
          {links.map(l => <Link href={l.href} key={l.href}>{l.label}</Link>)}
        </div>
      </div>
    </section>
  );
}
