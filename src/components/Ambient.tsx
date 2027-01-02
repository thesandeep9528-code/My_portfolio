// The background stays in the viewport and needs no scroll subscriptions.
export function Ambient() {
  return (
    <div className="portfolio-atmosphere" aria-hidden>
      <div className="atmosphere-light" />
      <div className="atmosphere-stars" />
      <div className="atmosphere-fireflies" />
      <div className="atmosphere-bubbles" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span
            key={index}
            style={{
              "--bubble-x": `${5 + ((index * 37) % 90)}%`,
              "--bubble-size": `${14 + ((index * 17) % 30)}px`,
              "--bubble-duration": `${17 + ((index * 7) % 16)}s`,
              "--bubble-delay": `${-((index * 5) % 25)}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
