// The word-in-example check (validate.ts, showsWord): an example shows its
// word in any normal Spanish form, and never by accident.
import { describe, expect, test } from "vitest";
import { showsWord } from "~/lib/vocabulary/validate";
import type { VocabularyMeaning } from "~/lib/vocabulary/types";

const sense = (es: string, pos: VocabularyMeaning["pos"]) => ({ es, pos }) as VocabularyMeaning;

describe("an example shows its word in any normal form", () => {
  test.each([
    ["rojo", "adjetivo", "La camisa es roja."],
    ["pez", "sustantivo", "Hay muchos peces en el río."],
    ["preferir", "verbo", "Prefiero el café de olla."],
    ["seguir", "verbo", "Sigo derecho dos cuadras."],
    ["morir", "verbo", "Su abuelo murió el año pasado."],
    ["tocar", "verbo", "No toques eso."],
    ["empezar", "verbo", "Empecé a trabajar a las ocho."],
    ["agradecer", "verbo", "Le agradezco mucho su ayuda."],
    ["estar", "verbo", "Estuve en Puebla el lunes."],
    ["hacer", "verbo", "Hicimos tamales en casa."],
    ["ir", "verbo", "Ayer fui al mercado."],
    ["darse cuenta", "expresion", "No me di cuenta de la hora."],
    ["echarle ganas", "expresion", "Échale ganas al examen."],
    ["ponerse las pilas", "expresion", "Me puse las pilas con el inglés."],
    ["hacer fila", "expresion", "Hicimos fila una hora."],
    ["meter la pata", "expresion", "Metí la pata con mi jefa."],
  ] as const)("%s in «%s»", (es, pos, example) => {
    expect(showsWord(sense(es, pos), example)).toBe(true);
  });
});

describe("and not by accident", () => {
  test.each([
    ["malo", "adjetivo", "Perdí mi maleta en el aeropuerto."],
    ["mesa", "sustantivo", "El mes que viene voy a Oaxaca."],
    ["comer", "verbo", "Vamos al cine el sábado."],
    ["ponerse las pilas", "expresion", "Me puse la chamarra."],
  ] as const)("%s not in «%s»", (es, pos, example) => {
    expect(showsWord(sense(es, pos), example)).toBe(false);
  });
});
