// The lesson curriculum built so far. Server-only: import from src/server or
// tests, never from a page (answers live here).
import type { Lesson, Unit } from "./types";
import { UNIT_01 } from "./units/unit-01";
import { UNIT_02 } from "./units/unit-02";
import { UNIT_03 } from "./units/unit-03";
import { UNIT_04 } from "./units/unit-04";
import { UNIT_05 } from "./units/unit-05";
import { UNIT_06 } from "./units/unit-06";
import { UNIT_07 } from "./units/unit-07";
import { UNIT_08 } from "./units/unit-08";
import { UNIT_09 } from "./units/unit-09";
import { UNIT_10 } from "./units/unit-10";
import { UNIT_11 } from "./units/unit-11";
import { UNIT_12 } from "./units/unit-12";
import { UNIT_13 } from "./units/unit-13";
import { UNIT_14 } from "./units/unit-14";
import { UNIT_15 } from "./units/unit-15";
import { UNIT_16 } from "./units/unit-16";
import { UNIT_17 } from "./units/unit-17";
import { UNIT_18 } from "./units/unit-18";
import { UNIT_19 } from "./units/unit-19";
import { UNIT_20 } from "./units/unit-20";
import { UNIT_21 } from "./units/unit-21";
import { UNIT_22 } from "./units/unit-22";
import { UNIT_23 } from "./units/unit-23";
import { UNIT_24 } from "./units/unit-24";
import { UNIT_25 } from "./units/unit-25";
import { UNIT_26 } from "./units/unit-26";
import { UNIT_27 } from "./units/unit-27";
import { UNIT_28 } from "./units/unit-28";
import { UNIT_29 } from "./units/unit-29";
import { UNIT_30 } from "./units/unit-30";
import { UNIT_31 } from "./units/unit-31";
import { UNIT_32 } from "./units/unit-32";
import { UNIT_33 } from "./units/unit-33";
import { UNIT_34 } from "./units/unit-34";
import { UNIT_35 } from "./units/unit-35";
import { UNIT_36 } from "./units/unit-36";
import { UNIT_37 } from "./units/unit-37";
import { UNIT_38 } from "./units/unit-38";
import { UNIT_39 } from "./units/unit-39";
import { UNIT_40 } from "./units/unit-40";
import { UNIT_41 } from "./units/unit-41";
import { UNIT_42 } from "./units/unit-42";
import { UNIT_43 } from "./units/unit-43";
import { UNIT_44 } from "./units/unit-44";
import { UNIT_45 } from "./units/unit-45";
import { UNIT_46 } from "./units/unit-46";
import { UNIT_47 } from "./units/unit-47";
import { UNIT_48 } from "./units/unit-48";
import { UNIT_49 } from "./units/unit-49";
import { UNIT_50 } from "./units/unit-50";
import { UNIT_51 } from "./units/unit-51";
import { UNIT_52 } from "./units/unit-52";
import { UNIT_53 } from "./units/unit-53";
import { UNIT_54 } from "./units/unit-54";
import { UNIT_55 } from "./units/unit-55";
import { UNIT_56 } from "./units/unit-56";
import { UNIT_57 } from "./units/unit-57";
import { UNIT_58 } from "./units/unit-58";
import { UNIT_59 } from "./units/unit-59";
import { UNIT_60 } from "./units/unit-60";
import { UNIT_61 } from "./units/unit-61";
import { UNIT_62 } from "./units/unit-62";
import { UNIT_63 } from "./units/unit-63";
import { UNIT_64 } from "./units/unit-64";
import { UNIT_65 } from "./units/unit-65";
import { UNIT_66 } from "./units/unit-66";
import { UNIT_67 } from "./units/unit-67";
import { UNIT_68 } from "./units/unit-68";
import { UNIT_69 } from "./units/unit-69";
import { UNIT_70 } from "./units/unit-70";
import { UNIT_71 } from "./units/unit-71";
import { UNIT_72 } from "./units/unit-72";
import { UNIT_73 } from "./units/unit-73";
import { UNIT_74 } from "./units/unit-74";
import { UNIT_75 } from "./units/unit-75";

export const UNITS: Unit[] = [UNIT_01, UNIT_02, UNIT_03, UNIT_04, UNIT_05, UNIT_06, UNIT_07, UNIT_08, UNIT_09, UNIT_10, UNIT_11, UNIT_12, UNIT_13, UNIT_14, UNIT_15, UNIT_16, UNIT_17, UNIT_18, UNIT_19, UNIT_20, UNIT_21, UNIT_22, UNIT_23, UNIT_24, UNIT_25, UNIT_26, UNIT_27, UNIT_28, UNIT_29, UNIT_30, UNIT_31, UNIT_32, UNIT_33, UNIT_34, UNIT_35, UNIT_36, UNIT_37, UNIT_38, UNIT_39, UNIT_40, UNIT_41, UNIT_42, UNIT_43, UNIT_44, UNIT_45, UNIT_46, UNIT_47, UNIT_48, UNIT_49, UNIT_50, UNIT_51, UNIT_52, UNIT_53, UNIT_54, UNIT_55, UNIT_56, UNIT_57, UNIT_58, UNIT_59, UNIT_60, UNIT_61, UNIT_62, UNIT_63, UNIT_64, UNIT_65, UNIT_66, UNIT_67, UNIT_68, UNIT_69, UNIT_70, UNIT_71, UNIT_72, UNIT_73, UNIT_74, UNIT_75];

export const UNITS_BY_SLUG = new Map(UNITS.map((u) => [u.slug, u]));

export const LESSONS: { lesson: Lesson; unit: Unit; index: number }[] = UNITS.flatMap((unit) =>
  unit.lessons.map((lesson, index) => ({ lesson, unit, index })),
);

export const LESSONS_BY_SLUG = new Map(LESSONS.map((l) => [l.lesson.slug, l]));
export const LESSONS_BY_ID = new Map(LESSONS.map((l) => [l.lesson.id, l]));
