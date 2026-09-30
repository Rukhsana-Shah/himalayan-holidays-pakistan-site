import Link from 'next/link';
import PageHero from '@/components/PageHero';

export default function NotFound() {
  return (
    <>
      <PageHero
        image="hh-005.jpg"
        eyebrow="404"
        title={<>This trail <em>doesn’t exist</em></>}
        intro="The page you were looking for has moved or never existed."
        crumbs={[{ label: 'Page not found' }]}
      />
      <section>
        <div className="container center">
          <Link href="/" className="btn btn-teal">Back to Home →</Link>{' '}
          <Link href="/programs" className="btn btn-gold">Browse Programs →</Link>
        </div>
      </section>
    </>
  );
}
