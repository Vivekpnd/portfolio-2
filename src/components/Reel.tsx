import Image from "next/image";
import { projects } from "@/content/portfolio";
export function Reel({ index }: { index: number }) {
  return (
    <div className="frame art">
      <Image
        unoptimized
        width={1680}
        height={945}
        src={"/renders/" + index + ".webp"}
        alt={
          projects[index].name +
          " interface concept on " +
          ([0, 2, 6].includes(index) ? "two phones" : "a tablet")
        }
      />
    </div>
  );
}
