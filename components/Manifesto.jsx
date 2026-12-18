
export default function Manifesto() {
  return (
    <div className={"mountain-track"}>
      <section className={"manifesto"} id={"journal"} style={{"--image-ratio": "1672/941"}}>
        <img alt={"Alpine mountain panorama"} decoding={"async"} loading={"lazy"} src={"/images/alpine-mountain-panorama.webp"} />
        <div aria-hidden={"true"} className={"mountain-word"}>{"ASCEND"}</div>
        <img alt={""} aria-hidden={"true"} className={"mountain-front"} src={"/images/ascend-image.png"} />
        <div className={"manifesto-copy"}>
          <small>{"THE ASCEND MINDSET"}</small>
          <h2>{"BEYOND"}<br />{"THE LIMIT."}</h2>
          <p>{"Progress begins where comfort ends."}</p>
        </div>
      </section>
    </div>
  );
}
