import { slides } from "../lib/slides";

export function HeroBackgrounds() {
  return (
    <div className="bgs" id="bgs" aria-hidden="true">
      {slides.map((slide, i) => (
        <div key={slide.img} className={"bg" + (i === 0 ? " is-on" : "")}
          style={i === 0 ? { opacity: 1, zIndex: 2 } : { opacity: 0, zIndex: 0 }}>
          <i style={{ backgroundImage: `url(${slide.img})` }} />
        </div>
      ))}
    </div>
  );
}

export function HeroSlides() {
  return (
    <div className="stage" id="stage">
      {slides.map((slide, i) => (
        <div className={"pane" + (i === 0 ? " is-on" : "")}
          key={slide.img} aria-hidden={i !== 0}>
          <div className="mask"><div className="eyebrow">{slide.eyebrow}<span className="rule" /></div></div>
          <h1 className="title"><span className="mask"><span>{slide.t1}</span></span><span className="mask"><span>{slide.t2}</span></span></h1>
          <svg className="swoosh" viewBox="0 0 420 34" fill="none"><path d="M4 30C90 12 250 2 416 4" stroke="#b8c9d2" strokeWidth="7" strokeLinecap="round" /></svg>
          <div className="mask"><p className="sub">{slide.before}<br /><b>{slide.bold}</b>{slide.after}</p></div>
          <div className="mask"><div><a href={slide.href} className="cta">{slide.cta}<span className="dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h12M12 6l6 6-6 6" /></svg></span></a></div></div>
        </div>
      ))}
    </div>
  );
}
