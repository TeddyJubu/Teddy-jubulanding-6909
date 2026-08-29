import { Nav } from "../components/site/nav";
import { Hero } from "../components/site/hero";
import { Statement } from "../components/site/statement";
import { Problem } from "../components/site/problem";
import { AgentFlow } from "../components/site/agent-flow";
import { Services } from "../components/site/services";
import { Outcomes } from "../components/site/outcomes";
import { Process } from "../components/site/process";
import { Proof } from "../components/site/proof";
import { Fit } from "../components/site/fit";
import { Faq } from "../components/site/faq";
import { Cta } from "../components/site/cta";
import { Footer } from "../components/site/footer";

function Index() {
  return (
    <main className="relative bg-black">
      <a href="#top" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <Statement />
      <Problem />
      <AgentFlow />
      <Services />
      <Outcomes />
      <Process />
      <Proof />
      <Fit />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}

export default Index;
