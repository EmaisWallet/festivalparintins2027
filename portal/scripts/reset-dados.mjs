// Apaga os dados locais (aprovações, pautas e medições feitas no portal) e volta ao seed.
import { rmSync } from "fs";
rmSync(new URL("../data/local", import.meta.url), { recursive: true, force: true });
console.log("Dados locais apagados. O portal volta ao estado inicial na próxima abertura.");
