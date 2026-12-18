
export default function Gymwear() {
  return (
    <section className={"gender"} id={"gymwear"}>
      <div className={"eyebrow"}>{"MADE FOR MOVEMENT"}</div>
      <h2>{"YOUR PACE."}<br />{"YOUR RULES."}</h2>
      <div className={"gender-grid"}>
        <a href={"#shop"} style={{"--image-ratio": "1086/1448"}}><img alt={"Men’s training campaign"} decoding={"async"} loading={"lazy"} src={"/images/men-s-training-campaign.webp"} /><div>
            <small>{"COLLECTION"}</small>
            <h3>{"MEN "}<svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M6 18 18 6M8 6h10v10"}></path></svg></h3>
          </div></a>
        <a href={"#shop"} style={{"--image-ratio": "1086/1448"}}><img alt={"Women’s training campaign"} decoding={"async"} loading={"lazy"} src={"/images/women-s-training-campaign.webp"} /><div>
            <small>{"COLLECTION"}</small>
            <h3>{"WOMEN "}<svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M6 18 18 6M8 6h10v10"}></path></svg></h3>
          </div></a>
      </div>
    </section>
  );
}
