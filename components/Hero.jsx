import { slides } from "../lib/slides";
import Header from "./Header";
import { HeroBackgrounds, HeroSlides } from "./HeroSlides";
import HeroEffects from "./HeroEffects";

export default function Hero() {
  return (
    <section className={"hero"} id={"top"}>
      <HeroBackgrounds />
      <div className={"wash"}></div>
      <div className={"arc"}></div>
      <Header />
      <HeroSlides />
      <div className={"counter"}>
        <span id={"cNum"}>{"01"}</span>
        <span className={"of"}>{"/ 03"}</span>
        <span className={"bar"}><i id={"cBar"}></i></span>
      </div>
      <div className={"foot"}>
        <div className={"features"}>
          <div className={"feat"}>
            <svg fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.6"} viewBox={"0 0 24 24"}><path d={"M3 18.5 9 7l4 7 2.2-3.6L21 18.5H3Z"}></path><path d={"M7.4 13.6h3.2"}></path></svg>
            <p>{"Built For"}<br />{"Every Mile"}</p>
          </div>
          <span className={"divider"}></span>
          <div className={"feat"}>
            <svg fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.6"} viewBox={"0 0 24 24"}><path d={"M13.2 2.6 4.8 13.4h5.1l-1 8 8.3-10.8h-5l1-8Z"}></path></svg>
            <p>{"Engineered"}<br />{"To Perform"}</p>
          </div>
          <span className={"divider"}></span>
          <div className={"feat"}>
            <svg fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.6"} viewBox={"0 0 24 24"}><circle cx={"9"} cy={"8"} r={"3.1"}></circle><path d={"M2.8 19.4c0-3 2.8-5.2 6.2-5.2s6.2 2.2 6.2 5.2"}></path><path d={"M16.2 5.4a3.1 3.1 0 0 1 0 5.6"}></path><path d={"M17.6 14.6c2.3.7 3.9 2.5 3.9 4.8"}></path></svg>
            <p>{"Worn By"}<br />{"The Relentless"}</p>
          </div>
        </div>
        <a className={"next"} id={"nextCard"} href={"#top"} aria-label={"Show next slide"}><span className={"next__img"} id={"nextImg"} style={{ backgroundImage: `url(${slides[1].img})` }}></span><span><h4 id={"nextTitle"}>{"Built To Move"}</h4><p id={"nextCopy"}>{"Next: the gymwear range."}</p></span><span className={"go"}><svg fill={"none"} stroke={"currentColor"} strokeWidth={"2"} viewBox={"0 0 24 24"}><path d={"M5 12h12M12 6l6 6-6 6"}></path></svg></span></a>
      </div>
      <HeroEffects />
    </section>
  );
}
