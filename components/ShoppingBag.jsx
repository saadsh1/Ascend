"use client";

import { useEffect, useRef, useState } from "react";

export default function ShoppingBag() {
  const dialog = useRef(null);
  const [items, setItems] = useState([]);
  useEffect(() => {
    const onClick = (event) => {
      const add = event.target.closest(".add[data-name][data-price]");
      if (add) {
        setItems((current) => [...current, { name: add.dataset.name, price: Number(add.dataset.price) }]);
        if (!dialog.current.open) dialog.current.showModal();
      } else if (event.target.closest("#bag, .footer-bag")) {
        if (!dialog.current.open) dialog.current.showModal();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    const label = document.querySelector("#bag .bag-label");
    if (label) label.textContent = `Bag (${items.length})`;
  }, [items.length]);
  return (
    <dialog id="cartDialog" ref={dialog} aria-label="Shopping bag">
      <div className="heading"><strong>Your bag</strong><button id="closeBag" type="button" onClick={() => dialog.current.close()}>Close</button></div>
      <div id="items">
        {items.length ? items.map((item, i) => (
          <p key={i}>{item.name} · ${item.price} <button type="button" onClick={() => setItems(items => items.filter((_, index) => index !== i))}>Remove</button></p>
        )) : "Your bag is empty."}
      </div>
      <p id="total">Total: ${items.reduce((total, item) => total + item.price, 0)}</p>
      <p style={{ marginTop: 15, fontSize: 12 }}>Demo storefront. Checkout is not connected.</p>
    </dialog>
  );
}
