import { photoCredit } from '@/lib/photos';

/** Small attribution line for the Commons photos a page uses. */
export default function PhotoCredits({ files }: { files: string[] }) {
  const credits = [...new Set(files)].flatMap(f => photoCredit(f) ?? []);
  if (!credits.length) return null;
  return (
    <p className="photo-credits">
      Photos via Wikimedia Commons:{' '}
      {credits.map((c, i) => (
        <span key={c.source}>
          {i > 0 && ' · '}
          {c.caption} — <a href={c.source} target="_blank" rel="noopener">{c.author}</a>, {c.license}
        </span>
      ))}
    </p>
  );
}
