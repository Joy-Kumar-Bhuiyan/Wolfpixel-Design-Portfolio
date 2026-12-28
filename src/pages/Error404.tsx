export default function Error404() {
  return (
    <main className="wrap section">
      <h1 className="section-title">Page unavailable.</h1>
      <a className="button primary" href={import.meta.env.BASE_URL}>Return to the portfolio</a>
    </main>
  );
}
