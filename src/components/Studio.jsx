import useReveal from './useReveal.js'

export default function Studio() {
  const ref = useReveal()
  return (
    <section className="section" id="studio">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">The space</p>
          <h2>Inside the shop</h2>
          <p className="sub">Look for the red-brick building with the blue Tattoos &amp; Body Piercing signs.</p>
        </div>
        <div className="studio-grid reveal" ref={ref}>
          <figure className="clay">
            <img src="/images/interior.webp" width="1464" height="566" loading="lazy"
                 alt="Inside Ink Machine Tattoo &amp; Piercing with an Ink Machine gear sign, glass-block counters and tattoo stations" />
          </figure>
        </div>
      </div>
    </section>
  )
}
