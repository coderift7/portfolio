import Image from "next/image";
import hebelwerkDesktop from "../../../public/images/hantel-desktop.webp";
import hebelwerkMobile from "../../../public/images/hantel-mobile.webp";
import cafeDesktop from "../../../public/images/cafe-morgenlicht-desktop.webp";
import cafeMobile from "../../../public/images/cafe-morgenlicht-mobile.webp";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "./routes";

export default function MoreWork({ lang, title }: { lang: Language; title: string }) {
  const en = lang === "en";
  const demos = [
    { name: "HEBELWERK – Personal Trainer", path: "hantel", desktop: hebelwerkDesktop, mobile: hebelwerkMobile },
    { name: "Café Morgenlicht", path: "cafe", desktop: cafeDesktop, mobile: cafeMobile },
  ];
  return (
    <div className="more-work" role="group" aria-labelledby="more-work-heading">
      <h2 id="more-work-heading">{title}</h2>
      <div className="detail-grid">
        {demos.map((demo) => (
          <article key={demo.path}>
            <h3 id={`title-${demo.path}`}>{demo.name}</h3>
            <a
              className="demo-preview"
              href={`/demo/${demo.path}/${en && demo.path === "hantel" ? "?lang=en" : ""}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="demo-devices" aria-hidden="true">
                <span className="demo-laptop">
                  <Image src={demo.desktop} alt={`${demo.name} – ${en ? "Laptop preview" : "Laptopansicht"}`} />
                </span>
                <span className="demo-phone">
                  <Image src={demo.mobile} alt={`${demo.name} – ${en ? "Mobile preview" : "Handyansicht"}`} />
                </span>
              </span>
              <span className="demo-open">
                {en ? "Open demo" : "Demo öffnen"}<span className="sr-only"> {demo.name} ({en ? "Laptop and mobile" : "Laptop und Handy"})</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
