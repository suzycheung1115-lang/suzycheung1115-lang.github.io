import Link from 'next/link';
import Board, { BoardIntro } from '@/components/Board';

export default function NotFound() {
  return (
    <Board reveal={false}>
      <BoardIntro heading="Not found" intro="This page has moved or never existed." />
      <p style={{ textAlign: 'center', margin: 0 }}>
        <Link href="/" className="t-label">
          ← Back to the studio
        </Link>
      </p>
    </Board>
  );
}
