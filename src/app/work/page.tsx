import { Headline, Gallery } from "@/components/Work";
export const metadata = { title: "Latest Work" };
export default function Work() {
  return (
    <>
      <Headline text="Latest Work" />
      <Gallery />
    </>
  );
}
