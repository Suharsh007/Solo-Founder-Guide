import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Topic } from "./pages/Topic";
import { Calculator } from "./pages/Calculator";
import { CaseStudies } from "./pages/CaseStudies";
import { Tools } from "./pages/Tools";
import { Consult } from "./pages/Consult";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";

// §5 - full route table. Topic hubs share one data-driven component.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/topics/:slug" element={<Topic />} />
      <Route path="/calculator" element={<Calculator />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/tools" element={<Tools />} />
      <Route path="/consult" element={<Consult />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
