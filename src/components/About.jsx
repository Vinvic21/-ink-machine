import useReveal from './useReveal.js'
import { business } from '../data/businessInfo.js'

export default function About() {
  const ref = useReveal()
  return (
    <section className="section" id="about">
      <div className="container about reveal" ref={ref}>
        <div className="about-text">
          <p className="eyebrow">About the shop</p>
          <h2>Tattoos and piercing in Lincoln, Nebraska</h2>
          <p>
            {business.name} is a tattoo and body piercing shop at {business.street} in {business.city},
            Nebraska. The gallery shows a range of work, including traditional designs, lettering,
            colour pieces and fresh line work.
          </p>
          <p>
            Have a look at the photos, then call the shop to talk through your idea. The shop is open
            Tuesday to Saturday; see the opening hours below.
          </p>
          <ul className="tags">
            <li className="clay-sm">Tattoos</li>
            <li className="clay-sm">Body piercing</li>
            <li className="clay-sm">Open Tuesday – Saturday</li>
          </ul>
        </div>
        <figure className="about-photo clay">
          <img src="/images/panther.webp" width="663" height="764" loading="lazy"
               alt="Traditional-style black panther tattoo with red claw marks" />
        </figure>
      </div>
    </section>
  )
}
