import { createBrowserRouter } from "react-router";

// Landing
import Home from "./pages/Home";

// English V
import EnglishVHome from "./pages/english-v/Home";
import EnglishVAssignment1 from "./pages/english-v/Assignment1";
import EnglishVAssignment2 from "./pages/english-v/Assignment2";
import EnglishVAssignment3 from "./pages/english-v/Assignment3";

// Communication in the Professional and Commercial Field
import CommunicationHome from "./pages/communication/Home";
import CommunicationAssignment1 from "./pages/communication/Assignment1";

export const router = createBrowserRouter([
  // ── Landing ───────────────────────────────────────────
  {
    path: "/",
    Component: Home,
  },

  // ── English V ─────────────────────────────────────────
  {
    path: "/english-v",
    Component: EnglishVHome,
  },
  {
    path: "/english-v/actividad-1",
    Component: EnglishVAssignment1,
  },
  {
    path: "/english-v/actividad-2",
    Component: EnglishVAssignment2,
  },
  {
    path: "/english-v/actividad-3",
    Component: EnglishVAssignment3,
  },

  // ── Communication in the Professional and Commercial Field ──
  {
    path: "/communication",
    Component: CommunicationHome,
  },
  {
    path: "/communication/actividad-1",
    Component: CommunicationAssignment1,
  },
]);
