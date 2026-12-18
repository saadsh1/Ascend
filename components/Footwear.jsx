
export default function Footwear() {
  return (
    <section className={"signature"} id={"footwear"}>
      <div className={"eyebrow"}>{"SIGNATURE FOOTWEAR "}</div>
      <h2>{"ENGINEERED"}<br />{"TO MOVE."}</h2>
      <div className={"shoe-stage"}>
        <div className={"outline-word"}>{"AERO RUNNER"}</div>
        <img alt={"Silver Aero Runner floating shoe"} decoding={"async"} loading={"lazy"} src={"/images/silver-aero-runner-floating-shoe.webp"} />
        <div className={"shoe-points"}>
          <details style={{"--x": "44%", "--y": "31%"}}>
            <summary aria-expanded={"false"} aria-label={"Mesh upper"}></summary>
            <div className={"hot-card"}>
              <strong>{"Mesh upper"}</strong>
              <p>{"Open mesh texture across the upper gives the shoe a lightweight visual profile."}</p>
            </div>
          </details>
          <details style={{"--x": "31%", "--y": "65%"}}>
            <summary aria-expanded={"false"} aria-label={"Sculpted midsole"}></summary>
            <div className={"hot-card"}>
              <strong>{"Sculpted midsole"}</strong>
              <p>{"A sculpted sole profile with layered contours from heel to forefoot."}</p>
            </div>
          </details>
          <details style={{"--x": "76%", "--y": "79%"}}>
            <summary aria-expanded={"false"} aria-label={"Textured outsole"}></summary>
            <div className={"hot-card"}>
              <strong>{"Textured outsole"}</strong>
              <p>{"Defined tread geometry and textured rubber contact surfaces."}</p>
            </div>
          </details>
        </div>
      </div>
      <div className={"signature-bottom"}>
        <div className={"shoe-meta"}>
          <strong>{"AERO RUNNER"}</strong>
          <span>{"$120"}</span>
        </div>
        <div className={"shoe-color"}><i></i>{" Silver / Charcoal"}</div>
        <p>{"Meet the Aero Runner. A bold silhouette for everyday movement."}</p>
        <button className={"add action"} data-name={"Aero Runner"} data-price={"120"}>{"ADD TO BAG "}<span className={"action-dot"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.8"} viewBox={"0 0 24 24"}><path d={"M5 12h14m-6-6 6 6-6 6"}></path></svg></span></button>
      </div>
    </section>
  );
}
