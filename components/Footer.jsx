
export default function Footer() {
  return (
    <footer className={"fresh-footer"}>
      <div className={"footer-grid"}>
        <div className={"footer-intro"}>
          <strong>{"MADE FOR MOVEMENT."}</strong>
          <p>{"Performance for every pace. Built for the work, wherever it takes you."}</p>
        </div>
        <div>
          <h3>{"SHOP"}</h3>
          <a href={"#footwear"}>{"Footwear"}</a>
          <a href={"#gymwear"}>{"Gymwear"}</a>
          <a href={"#collections"}>{"New collection"}</a>
        </div>
        <div>
          <h3>{"EXPLORE"}</h3>
          <a href={"#journal"}>{"Our mindset"}</a>
          <a href={"#technology"}>{"The details"}</a>
          <a href={"#top"}>{"Back to top"}</a>
        </div>
        <div>
          <h3>{"YOUR BAG"}</h3>
          <button className={"footer-bag"} type={"button"}>{"View shopping bag"}</button>
          <p>{"Concept storefront"}</p>
        </div>
      </div>
      <h2>{"ASCEND"}</h2>
      <div className={"footer-bottom"}>
        <small>{"© ASCEND · CONCEPT STORE"}</small>
        <small>{"NEVER STAND STILL."}</small>
      </div>
    </footer>
  );
}
