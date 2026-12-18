
export default function Collection() {
  return (
    <section className={"collection"} id={"collections"}>
      <div className={"eyebrow"}>{"THE PERFORMANCE SERIES "}<span>{"ASCEND®"}</span></div>
      <div className={"section-head"}>
        <h2>{"NEW COLLECTION"}</h2>
        <button aria-expanded={"false"} className={"ref-filter-toggle"}>{"FILTERS "}<svg aria-hidden={"true"} fill={"none"} height={"15"} stroke={"currentColor"} strokeWidth={"1.7"} viewBox={"0 0 24 24"} width={"15"}><path d={"M4 7h16M7 12h10M10 17h4"}></path></svg></button>
      </div>
      <div className={"filters ref-filters"} hidden>
        <button className={"active"} data-filter={"All"}>{"All"}</button>
        <button data-filter={"Footwear"}>{"Footwear"}</button>
        <button data-filter={"Gymwear"}>{"Gymwear"}</button>
      </div>
      <div className={"collection-grid"} id={"shop"}>
        <div className={"feature"}>
          <img alt={"Athlete in technical outerwear"} decoding={"async"} loading={"lazy"} src={"/images/athlete-in-technical-outerwear.webp"} />
          <div>
            <small>{"FIELD NOTES"}</small>
            <h3>{"BUILT TO"}<br />{"GO BEYOND."}</h3>
          </div>
        </div>
        <div className={"products"}>
          <article className={"product"} data-category={"Gymwear"}>
            <div className={"product-photo"}>
              <img alt={"Core Training Tee"} decoding={"async"} loading={"lazy"} src={"/images/core-training-tee.webp"} />
              <button aria-label={"Add Core Training Tee to bag"} className={"add"} data-name={"Core Training Tee"} data-price={"35"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M12 5v14M5 12h14"}></path></svg></button>
            </div>
            <div className={"product-info"}>
              <h3>{"Core Training Tee"}</h3>
              <span>{"$35"}</span>
            </div>
            <small>{"Gymwear"}</small>
          </article>
          <article className={"product"} data-category={"Gymwear"}>
            <div className={"product-photo"}>
              <img alt={"Alpine Shell"} decoding={"async"} loading={"lazy"} src={"/images/alpine-shell.webp"} />
              <button aria-label={"Add Alpine Shell to bag"} className={"add"} data-name={"Alpine Shell"} data-price={"95"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M12 5v14M5 12h14"}></path></svg></button>
            </div>
            <div className={"product-info"}>
              <h3>{"Alpine Shell"}</h3>
              <span>{"$95"}</span>
            </div>
            <small>{"Gymwear"}</small>
          </article>
          <article className={"product"} data-category={"Gymwear"}>
            <div className={"product-photo"}>
              <img alt={"Motion Jogger"} decoding={"async"} loading={"lazy"} src={"/images/motion-jogger.webp"} />
              <button aria-label={"Add Motion Jogger to bag"} className={"add"} data-name={"Motion Jogger"} data-price={"65"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M12 5v14M5 12h14"}></path></svg></button>
            </div>
            <div className={"product-info"}>
              <h3>{"Motion Jogger"}</h3>
              <span>{"$65"}</span>
            </div>
            <small>{"Gymwear"}</small>
          </article>
          <article className={"product"} data-category={"Footwear"}>
            <div className={"product-photo"}>
              <img alt={"Aero Runner"} decoding={"async"} loading={"lazy"} src={"/images/aero-runner.webp"} />
              <button aria-label={"Add Aero Runner to bag"} className={"add"} data-name={"Aero Runner"} data-price={"120"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeWidth={"1.7"} viewBox={"0 0 24 24"}><path d={"M12 5v14M5 12h14"}></path></svg></button>
            </div>
            <div className={"product-info"}>
              <h3>{"Aero Runner"}</h3>
              <span>{"$120"}</span>
            </div>
            <small>{"Footwear"}</small>
          </article>
        </div>
      </div>
    </section>
  );
}
