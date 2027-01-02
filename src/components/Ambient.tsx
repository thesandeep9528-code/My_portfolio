// The background stays in the viewport and needs no scroll subscriptions.
export function Ambient() {
  return (
    <div className="portfolio-atmosphere" aria-hidden>
      <div className="atmosphere-light" />
      <div className="atmosphere-stars" />
      <div className="atmosphere-fireflies" />
    </div>
  );
}
