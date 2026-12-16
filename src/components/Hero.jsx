import {BiteStage} from '../experience/BiteStage.jsx'

export function Hero({t, motion, photo}) {
  return <section id="home" className="hero" aria-labelledby="poster">
    <BiteStage motion={motion} t={t} photo={photo}/>
  </section>
}
