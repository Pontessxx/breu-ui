import pantherDark from '../../../assets/pantera-escura.webp'
import pantherLight from '../../../assets/pantera-clara.webp'
import './Hero.scss'

/** The brand poster: the name takes the whole width, over the panther. */
export function Hero() {
  return (
    <section className="hero">
      <img className="hero__panther hero__panther--dark" src={pantherDark} width={1672} height={941} alt="" />
      <img className="hero__panther hero__panther--light" src={pantherLight} width={1672} height={941} alt="" />
      <div className="hero__giant" aria-hidden="true">
        BREU
      </div>
      <div className="hero__foot">
        <h1 className="hero__title">
          <span className="hero__soft">From the dark,</span>
          <br />
          only the essential shows
        </h1>
        <p className="hero__text">Breu is my design system. It doesn’t ask for attention. It takes it.</p>
      </div>
    </section>
  )
}
