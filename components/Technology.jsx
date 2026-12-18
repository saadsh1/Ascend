
export default function Technology() {
  return (
    <section className={"technology"} id={"technology"}>
      <div className={"tech-sticky"}>
        <div className={"eyebrow"}>{"THE DETAILS"}</div>
        <h2>{"NOTHING"}<br />{"BY CHANCE."}</h2>
      </div>
      <div className={"tech-grid"}>
        <article>
          <img alt={"Technical fabric stitching"} decoding={"async"} loading={"lazy"} src={"/images/technical-fabric-stitching.webp"} />
          <h3>{"TEXTURE & FORM"}</h3>
          <p>{"Every seam is part of the design. Close-up stitching and contrasting fabric textures bring structure and definition to the garment."}</p>
        </article>
        <article>
          <img alt={"Sneaker outsole construction"} decoding={"async"} loading={"lazy"} src={"/images/sneaker-outsole-construction.webp"} />
          <h3>{"GROUND CONTACT"}</h3>
          <p>{"Considered construction from heel to toe. Sculpted edges and defined tread patterns give the sole its distinctive profile."}</p>
        </article>
      </div>
    </section>
  );
}
