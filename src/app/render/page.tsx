import type { Metadata } from "next";
import Renderer from "./Renderer";

export const metadata: Metadata = { title: "render", robots: { index: false } };

export default function RenderPage() {
  return <Renderer />;
}
