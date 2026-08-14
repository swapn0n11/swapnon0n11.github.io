import ScrambleText from '@/components/Text/ScrambleText'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">

        <div className="footer-left">
          <div className="footer-brand">
            <div className="nav-signal-dot" />
            <span className="footer-brand-text">SWAPNONIL NANDI</span>
          </div>
          <p className="footer-tagline">
            Signal in the noise. Privacy by architecture.
          </p>
        </div>

        <div className="footer-center">
          <ScrambleText
            text="PHANTOM_LABSS"
            delay={0}
            duration={1}
            className="footer-phantom"
          />
        </div>

        <div className="footer-right">
          <span className="footer-copy">
            © {year} — ALL RIGHTS RESERVED
          </span>
          <span className="footer-built">
            BUILT WITH SIGNAL
          </span>
        </div>

      </div>

      {/* Bottom line */}
      <div className="footer-line" />
    </footer>
  )
}