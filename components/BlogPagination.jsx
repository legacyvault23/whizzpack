import Link from 'next/link';

// Real links (not buttons) so search engines can reach every blog list page.
function pageHref(n) {
  return n === 1 ? '/blogs' : `/blogs/page/${n}`;
}

export default function BlogPagination({ currentPage, totalPages }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="blog-pagination" aria-label="Blog pages">
      {currentPage > 1 && (
        <Link href={pageHref(currentPage - 1)} className="blog-pg-btn">&#8592; Previous</Link>
      )}
      <span className="blog-pg-nums">
        {pages.map(n => (
          <Link
            key={n}
            href={pageHref(n)}
            className={`blog-pg-num${n === currentPage ? ' active' : ''}`}
            aria-label={`Page ${n}`}
            aria-current={n === currentPage ? 'page' : undefined}
          >
            {n}
          </Link>
        ))}
      </span>
      {currentPage < totalPages && (
        <Link href={pageHref(currentPage + 1)} className="blog-pg-btn">Next &#8594;</Link>
      )}
    </nav>
  );
}
