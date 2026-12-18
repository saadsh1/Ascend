import Collection from "./Collection";
import Manifesto from "./Manifesto";
import Gymwear from "./Gymwear";
import Footwear from "./Footwear";
import Technology from "./Technology";
import Closing from "./Closing";
import Footer from "./Footer";

export default function Storefront() {
  return (
    <main className={"store fresh"}>
      <Collection />
      <Manifesto />
      <Gymwear />
      <Footwear />
      <Technology />
      <Closing />
      <Footer />
    </main>
  );
}
