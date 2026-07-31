export default function Home() {
  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          color: 'var(--white)',
          fontWeight: 800,
        }}>
          signal_{i + 1}
        </div>
      ))}
    </main>
  )
}