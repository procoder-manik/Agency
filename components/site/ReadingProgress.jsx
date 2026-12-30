/* How far down the article the reader is. Motion.jsx keeps --sp up to date. */
export default function ReadingProgress() {
  return <div aria-hidden="true" className="no-print fixed inset-x-0 top-0 z-[61] h-[3px] origin-left bg-gradient-to-r from-signal to-amber" style={{ transform: 'scaleX(var(--sp, 0))' }} />;
}
