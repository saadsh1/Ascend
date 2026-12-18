
export default function Header() {
  return (
    <header className={"nav"}>
      <div className={"brand"}><svg fill={"none"} viewBox={"0 0 24 24"}><path d={"M12 3 21 20H3L12 3Z"} fill={"currentColor"}></path><path d={"M12 11 16 20H8l4-9Z"} fill={"#e9eae6"}></path></svg>{"\n      ASCEND\n    "}</div>
      <nav className={"nav__links"}>
        <a className={"is-active"} href={"#footwear"}>{"Footwear"}</a>
        <a href={"#gymwear"}>{"Gymwear"}</a>
        <a href={"#collections"}>{"Collections"}</a>
        <a href={"#journal"}>{"Journal"}</a>
      </nav>
      <a className={"join"} href={"#collections"}>{"Shop Now\n      "}<span><svg fill={"none"} height={"15"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} viewBox={"0 0 24 24"} width={"15"}><path d={"M5 12h13M13 6l6 6-6 6"}></path></svg></span></a>
      <button className={"nav-bag"} id={"bag"}><span className={"bag-label"}>{"Bag (0)"}</span><span className={"action-dot"}><svg fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.8"} viewBox={"0 0 24 24"}><path d={"M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3"}></path></svg></span></button>
    </header>
  );
}
