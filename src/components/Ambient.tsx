// The background stays in the viewport and needs no scroll subscriptions.
export function Ambient() {
  return (
    <div className="portfolio-atmosphere" aria-hidden>
      <div className="atmosphere-light" />
      <div className="atmosphere-stars" />
      <div className="atmosphere-fireflies" />
      <div className="atmosphere-bubbles" aria-hidden="true">
        {Array.from({ length: 20 }, (_, index) => (
          <span
            key={index}
            style={{
              "--bubble-x": `${5 + ((index * 37) % 90)}%`,
              "--bubble-size": `${5 + ((index * 3) % 7)}px`,
              "--bubble-duration": `${11 + ((index * 4) % 8)}s`,
              "--bubble-delay": `${-((index * 2) % 11)}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
