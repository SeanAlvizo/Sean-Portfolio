export default function Hero({ hero, blurb }) {
  return (
    <header className="hero">
      <h1 className="hero-title">{hero}</h1>
      <p className="hero-blurb">{blurb}</p>
    </header>
  )
}
