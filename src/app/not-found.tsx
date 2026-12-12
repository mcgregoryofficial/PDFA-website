import Link from '@/components/SiteLink';

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h1 mt-3">That page does not exist</h1>
      <p className="lede mx-auto mt-4 max-w-md">
        The link may be out of date, or the protein identifier may not be in the collection.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/protein-of-the-day/archive" className="btn-ghost">
          Browse the protein archive
        </Link>
      </div>
    </section>
  );
}
