export default function StretchedName({ text }) {
  return (
    <h1 className="stretched-name" aria-label={text}>
      {text.split('').map((char, i) => (
        <span key={i}>{char === ' ' ? ' ' : char}</span>
      ))}
    </h1>
  )
}
