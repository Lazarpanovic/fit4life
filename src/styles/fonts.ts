import { Geist } from "next/font/google";

// One family for everything: Geist, a calm, modern grotesque with full
// Serbian Latin (č ć š ž đ) coverage.
export const display = Geist({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-display",
});
