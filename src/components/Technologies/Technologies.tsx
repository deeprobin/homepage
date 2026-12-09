import { Technology } from "../Technology/Technology";
import "./style.scss";
import { SiAstro, SiDotnet, SiRust, SiSolid, SiTypescript } from "solid-icons/si";

export const Technologies = () => (
  <div class="technologies">
    <Technology icon={<SiAstro />} href="https://astro.build/" name="Astro" />
    <Technology icon={<SiSolid />} href="https://www.solidjs.com/" name="Solid.JS" />
    <Technology icon={<SiTypescript />} href="https://www.typescriptlang.org/" name="TypeScript" />
    <Technology icon={<SiRust />} href="https://www.rust-lang.org/" name="Rust" />
    <Technology icon={<SiDotnet />} href="https://dotnet.microsoft.com/" name="C# / .NET" />
  </div>
);
