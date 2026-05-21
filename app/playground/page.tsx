import Navbar from "@/components/Navbar";
import PlaygroundCanvas from "@/components/PlaygroundCanvas";

export const metadata = { title: "Playground — gabo page" };

export default function PlaygroundPage() {
  return (
    <>
      <Navbar />
      <PlaygroundCanvas />
    </>
  );
}
