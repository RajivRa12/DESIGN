import { createHashRouter } from "react-router";
import Home from "./pages/Home";
import Advisory from "./pages/Advisory";
import Academy from "./pages/Academy";
import Blog from "./pages/Blog";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import Resources from "./pages/Resources";
import RiskAssessment from "./pages/RiskAssessment";
import Certifications from "./pages/Certifications";
import MobileApp from "./pages/MobileApp";

export const router = createHashRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/advisory",
    element: <Advisory />,
  },
  {
    path: "/academy",
    element: <Academy />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/events",
    element: <Events />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/team",
    element: <Team />,
  },
  {
    path: "/resources",
    element: <Resources />,
  },
  {
    path: "/risk-assessment",
    element: <RiskAssessment />,
  },
  {
    path: "/certifications",
    element: <Certifications />,
  },
  {
    path: "/mobile-app",
    element: <MobileApp />,
  },
]);