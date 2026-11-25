# Sobremesa — Dependencias curriculares

**Tarjeta 04 · Documento de Nivel 3 (currículo), complementario de [`SOBREMESA_MAPA_CURRICULAR.md`](SOBREMESA_MAPA_CURRICULAR.md)**
**Fecha:** 25 de noviembre de 2026
**Estado:** aprobado por Addie el 25 de noviembre de 2026 junto con el mapa curricular (decisiones CU1–CU5). Solo documentación.

El mapa curricular dice **qué se enseña y dónde**. Este documento dice **qué depende de qué**: el tipo de cada relación, qué evidencia hace falta antes de exigir un concepto, la secuencia recomendada, lo que puede ir en paralelo y dónde se valida. Los códigos (`G`, `F`, `P`, unidades `A1.2.3`) son los del mapa. Cuando este documento y el mapa difieran sobre una relación, manda este.

## Contenido
1. [Cómo leer las dependencias](#1-cómo-leer-las-dependencias)
2. [Grafos](#2-grafos)
3. [Prerrequisitos por concepto](#3-prerrequisitos-por-concepto)
4. [Papeles de cada concepto por unidad](#4-papeles-de-cada-concepto-por-unidad)
5. [Secuencia recomendada](#5-secuencia-recomendada)
6. [Contenido paralelo](#6-contenido-paralelo)
7. [Puntos de validación](#7-puntos-de-validación)
8. [Cómo mantener este documento](#8-cómo-mantener-este-documento)

---

## 1. Cómo leer las dependencias

### 1.1 Cuatro tipos de relación
| Tipo | Significado | Qué hace el sistema | En los grafos |
|---|---|---|---|
| **Obligatoria** | B no puede exigirse sin A: A es parte de su forma o de su significado (el subjuntivo se forma desde el presente) | Se puede **exponer** B, pero no se exige reconocer B si A no está introducido, ni producir B si A no está en etapa ≥3 (blueprint §4.3) | Flecha continua `A --> B` |
| **Recomendada** | B se aprende mejor con A, pero se puede aprender sin A | El selector prefiere A antes de B; no impide nada | Flecha punteada `A -.-> B` |
| **Paralela** | A y B no dependen entre sí y pueden tomarse en cualquier orden o a la vez | El selector las alterna según el repaso y los intereses | Línea sin flecha `A --- B` |
| **Refuerzo posterior** | B vuelve a trabajar A y lo consolida o amplía | El currículo garantiza que A aparezca en B (papel de consolidación o ampliación) | Flecha gruesa `A ==> B` |

### 1.2 No es una secuencia rígida
- **Nada se bloquea** (M2, blueprint §7.6). El estudiante puede abrir cualquier lección; el camino recomendado y la exigencia sí siguen las dependencias.
- **Las relaciones obligatorias son pocas a propósito.** Se declara obligatoria solo una relación de forma o de significado, no de tema.
- **Un concepto puede presentarse antes de sus prerrequisitos como exposición o bloque fijo** (M1; K7 y K8 del mapa): eso no rompe la dependencia, porque no se exige.

### 1.3 Evidencia que hace falta
| Para… | Se necesita en los prerrequisitos obligatorios |
|---|---|
| Introducir B (exposición, explicación) | Nada |
| Exigir reconocimiento o comprensión de B | A introducido (etapa ≥1) |
| Exigir producción de B | A en etapa ≥3 y B en etapa ≥4 (blueprint §4.3) |
| Contar B como dominado | Regla del blueprint §7.3 sobre B; A no necesita estar dominado |
| Avanzar el camino recomendado a la unidad siguiente | Objetivos de la unidad con la evidencia que declaran, o la comprobación (M2) |

---

## 2. Grafos

Los grafos son Mermaid editable. Se dibujan por área para que sean legibles; un concepto que aparece en dos grafos es el mismo concepto.

### 2.1 Niveles y cursos

```mermaid
flowchart LR
  classDef pre fill:#f3e9d2,stroke:#8a6d3b,color:#3b2f1e
  classDef a fill:#e4efd9,stroke:#5b7f3a,color:#22331a
  classDef b fill:#dde8f3,stroke:#3d6a8f,color:#1a2b3b
  classDef c fill:#ece1f0,stroke:#7a4f8a,color:#2e1e35
  classDef pr fill:#f7dede,stroke:#9a4a4a,color:#3a1c1c

  PA1["PA.1<br/>Primeros sonidos,<br/>primeras palabras"]:::pre
  A11["A1.1<br/>Mucho gusto"]:::a
  A12["A1.2<br/>En la ciudad"]:::a
  A21["A2.1<br/>Mi rutina y mi gente"]:::a
  A22["A2.2<br/>Lo que pasó"]:::a
  A23["A2.3<br/>Resolver la vida diaria"]:::a
  B11["B1.1<br/>Contar historias"]:::b
  B12["B1.2<br/>Planes, opiniones<br/>y razones"]:::b
  B13["B1.3<br/>Deseos, consejos<br/>y emociones"]:::b
  B21["B2.1<br/>Argumentar<br/>y convencer"]:::b
  B22["B2.2<br/>Lo que habría pasado"]:::b
  B23["B2.3<br/>Medios, trabajo<br/>y sociedad"]:::b
  C11["C1.1<br/>Matiz y precisión"]:::c
  C12["C1.2<br/>Lo implícito"]:::c
  C13["C1.3<br/>Textos y discursos"]:::c
  C21["C2.1<br/>Estilo y registro"]:::c
  C22["C2.2<br/>Variación y<br/>cultura profunda"]:::c
  PR1["PR.1<br/>Teléfono y correo"]:::pr
  PR2["PR.2<br/>Cuentas, pedidos<br/>y reuniones"]:::pr

  PA1 --> A11 --> A12
  A12 --> A21
  A12 --> A22
  A21 -.-> A22
  A22 --> A23
  A21 --> A23
  A22 --> B11
  A23 --> B13
  A21 --> B12
  B11 -.-> B12
  B12 --> B13
  B13 --> B21
  B12 --> B21
  B13 --> B22
  B11 --> B22
  B21 --> B23
  B22 -.-> B23
  B21 --> C11
  B22 --> C11
  B23 --> C12
  C11 --> C12
  C11 --> C13
  C12 -.-> C13
  C12 --> C21
  C13 --> C21
  B23 --> C22
  C21 -.-> C22
  B12 --> PR1
  B21 --> PR2
  PR1 --> PR2
  PR1 --- B13
  PR2 --- B22
```

Lectura: A2.1 y A2.2 dependen de A1.2 y pueden alternarse (A2.1 se recomienda primero porque G30 facilita G37). B1.2 depende de A2.1, no del pasado, así que puede empezarse antes de terminar B1.1. El recorrido profesional corre en paralelo con el camino principal.

### 2.2 Alfabetización y pronunciación (Pre-A1)

```mermaid
flowchart TD
  F01["F01 Vocales"] --> F02["F02 Alfabeto"]
  F01 --> F05["F05–F08 Consonantes<br/>parecidas"]
  F02 --> F04["F04 Dígrafos"]
  F04 --> F07["F07 /k/: c, qu, k"]
  F04 --> F11["F11 g, gu, gü"]
  F05 --> F20["F20 Sílaba"]
  F05 --> F09["F09–F19 Consonantes<br/>distintas"]
  F09 --> F12["F12 r / rr"]
  F20 --> F21["F21 Diptongo e hiato"]
  F20 --> F22["F22 Acento prosódico"]
  F21 --> F23["F23 Tilde"]
  F22 --> F23
  F23 --> F24["F24 Tilde diacrítica"]
  F09 --> F25["F25 Grupos<br/>consonánticos"]
  F23 --> LEER["PA.1.6<br/>Leer palabras"]
  F25 --> LEER
  F23 --> ESCR["PA.1.7<br/>Escribir palabras"]
  F17["F17 Seseo"] --> F38["F38 Ortografía<br/>de dudas"]
  F09 --> F17
  ESCR --> F38
  LEER --> PAL["PA.1.8<br/>Primeras palabras"]
  ESCR --> PAL
  PAL --- SOC["PA.1.9<br/>Expresiones sociales"]
  F22 -.-> F28["F28 Entonación"]
  F28 ==> F31["F31 Entonación<br/>mexicana (A2)"]
  F12 ==> F12B["F12 en A1–B1<br/>(automatizar)"]
  F23 ==> G35["G35 Pretérito:<br/>habló / hablo (A2)"]
  F23 ==> G43["G43 Mandatos<br/>con tilde (A2)"]
  F24 ==> G16["G16 Interrogativos (A1)"]
```

### 2.3 Sistema verbal

```mermaid
flowchart TD
  G05["G05 Pronombres sujeto<br/>tú / usted"] --> G06["G06 ser"]
  G05 --> G07["G07 estar"]
  G06 --> G08["G08 ser / estar"]
  G07 --> G08
  G05 --> G09["G09 tener"]
  G05 --> G11["G11 Presente -ar"]
  G11 --> G12["G12 Presente -er/-ir"]
  G12 --> G13["G13 Irregulares<br/>frecuentes"]
  G05 --> G10["G10 ir"]
  G10 --> G14["G14 ir a + inf."]
  G09 --> G23["G23 tener que,<br/>poder + inf."]
  G13 --> G23
  G13 --> G30["G30 Cambio de raíz"]
  G11 --> G31["G31 Reflexivos"]
  G07 --> G32["G32 estar + gerundio"]
  G11 --> G35["G35 Pretérito regular"]
  G12 --> G35
  G35 --> G36["G36 Pretérito irregular"]
  G30 --> G37["G37 Pretérito:<br/>cambios"]
  G35 --> G37
  G12 --> G38["G38 Imperfecto"]
  G35 --> G51["G51 Pretérito /<br/>imperfecto"]
  G36 --> G51
  G38 --> G51
  G38 --> G52["G52 soler, ya no"]
  G35 --> G53["G53 Perfecto<br/>compuesto"]
  G53 --> G54["G54 Pluscuamperfecto<br/>(reconocimiento B1)"]
  G54 ==> G78["G78 Pluscuamperfecto<br/>(producción B2)"]
  G14 --> G55["G55 Futuro"]
  G55 --> G56["G56 Condicional"]
  G55 --> G57["G57 si + presente"]
  G13 --> G58["G58 Presente de<br/>subjuntivo"]
  G30 --> G58
  G58 --> G59["G59 Deseos"]
  G58 --> G60["G60 Influencia"]
  G58 --> G61["G61 Emoción"]
  G58 --> G70["G70 para que"]
  G58 --> G71["G71 Temporales"]
  G55 --> G71
  G58 --> G72["G72 aunque"]
  G58 --> G73["G73 Relativas<br/>con subjuntivo"]
  G58 --> G74["G74 Duda"]
  G36 --> G75["G75 Imperfecto de<br/>subjuntivo"]
  G58 --> G75
  G75 --> G76["G76 si irreal"]
  G56 --> G76
  G57 -.-> G76
  G75 --> G77["G77 Correlación"]
  G59 --> G77
  G78 --> G79["G79 si hubiera…<br/>habría"]
  G75 --> G79
  G53 --> G80["G80 Futuro perfecto<br/>probabilidad"]
  G55 --> G80
  G53 --> G88["G88 Perfecto de<br/>subjuntivo"]
  G58 --> G88
  G77 ==> G90["G90 Subjuntivo<br/>como sistema (C1)"]
  G79 ==> G90
  G77 ==> G91["G91 Correlación<br/>completa (C1)"]
  G75 ==> G102["G102 -ra / -se (C2)"]
  G75 --> G100["G100 Futuro de<br/>subjuntivo (C2)"]
  G31 --- G32
  G33["G33 Comparativos"] --- G32
```

### 2.4 Pronombres, mandatos y estructuras con *gustar*

```mermaid
flowchart TD
  G03["G03 Artículos"] --> G41
  G05["G05 Sujeto"] --> G15["G15 gustar"]
  G15 --> G26["G26 doler"]
  G05 --> G41["G41 Objeto directo"]
  G41 --> G42["G42 Objeto indirecto"]
  G15 --> G42
  G28["G28 Indicaciones<br/>(bloques A1)"] ==> G43["G43 Mandatos<br/>afirmativos"]
  G41 --> G43
  G42 --> G63["G63 Pronombres dobles"]
  G41 --> G63
  G43 --> G62["G62 Mandatos<br/>negativos"]
  G58["G58 Subjuntivo"] --> G62
  G42 --> G69["G69 se accidental"]
  G47["G47 Se renta<br/>(bloque)"] ==> G82["G82 se impersonal<br/>y pasivo"]
  G05 --> G50["G50 para mí,<br/>conmigo"]
  G05 --> G18["G18 Posesivos"]
  G18 --> G34["G34 Posesivos tónicos"]
  G05 --> G66["G66 Estilo indirecto<br/>presente"]
  G66 --> G81["G81 Estilo indirecto<br/>pasado"]
  G77["G77 Correlación"] --> G81
```

### 2.5 Nombre, adjetivo y discurso

```mermaid
flowchart TD
  G01["G01 Género"] --> G02["G02 Número"]
  G01 --> G03["G03 Artículos"]
  G01 --> G04["G04 Concordancia"]
  G02 --> G04
  G03 --> G24["G24 al, del"]
  G01 --> G19["G19 Demostrativos"]
  G04 --> G33["G33 Comparativos"]
  G04 --> G46["G46 -mente"]
  G07["G07 estar"] --> G20["G20 hay / está"]
  G07 --> G22["G22 Preposiciones<br/>de lugar"]
  G06["G06 ser"] --> G64["G64 Relativos"]
  G64 --> G73["G73 Relativas<br/>con subjuntivo"]
  G64 --> G84["G84 lo que, el cual,<br/>cuyo"]
  G64 --> G95["G95 Hendidas (C1)"]
  G65["G65 Conectores"] --> G72["G72 aunque"]
  G65 --> G85["G85 Marcadores<br/>argumentativos"]
  G85 --> G93["G93 Reformulación"]
  G93 --> ENS["C1.3.1 Ensayo"]
  G92["G92 Nominalización"] --> ENS
  G67["G67 creo que"] --> G74["G74 no creo que<br/>+ subjuntivo"]
  G44["G44 por / para"] --> G70["G70 para que"]
  G17["G17 Negación"] --> G45["G45 Indefinidos"]
  G21["G21 Números"] --> G25["G25 Hora y fecha"]
```

### 2.6 Pragmática y registro

```mermaid
flowchart LR
  P01["P01 Saludos"] --> P02["P02 tú / usted"]
  P03["P03 Cortesía"] --> P05["P05 Pedir con<br/>cortesía"]
  P02 --> P05
  P05 --> P06["P06 Llamar la<br/>atención"]
  P02 --> P07["P07 Teléfono"]
  P05 -.-> P09["P09 Invitar y<br/>rechazar"]
  P10["P10 Reacciones<br/>coloquiales"] -.-> P11["P11 Diminutivos<br/>atenuadores"]
  P09 --> P12["P12 Opinión<br/>atenuada"]
  P12 --> P13["P13 Quejarse"]
  P02 --> P15["P15 Correo formal"]
  P12 --> P14["P14 Turnos"]
  P02 --> P18["P18 Cortesía en<br/>el trabajo"]
  P11 --> P17["P17 Ironía e<br/>implícitos"]
  P12 --> P17
  P17 --> P16["P16 Humor y<br/>doble sentido"]
  P16 --> P20["P20 Tabú<br/>(reconocimiento)"]
  P19["P19 Celebraciones<br/>y condolencias"] --- P18
  G56["G56 Condicional"] --> P12
  G94["G94 Atenuación<br/>gramatical"] --> P17
  G56 --> G94
```

---

## 3. Prerrequisitos por concepto

**Columnas.** *Obligatorios* y *Recomendados* según 1.1. *Dependientes*: conceptos que lo necesitan. *I / P / Co / Am*: nivel donde se introduce, se practica, se consolida y se amplía. *Evidencia antes de exigir producción*: qué debe tener el estudiante en los prerrequisitos (regla 1.3).

### 3.1 Pronunciación y alfabetización
| Concepto | Obligatorios | Recomendados | Dependientes | I / P / Co / Am | Evidencia antes de exigir producción |
|---|---|---|---|---|---|
| F01 Vocales | — | — | Todo | PA / PA / A1 / — | — |
| F02 Alfabeto | F01 | — | F04, deletreo (A1.1.3) | PA / PA / A1 / — | F01 en etapa ≥3 (dictado de vocales) |
| F04 Dígrafos | F02 | — | F07, F11, F12 | PA / PA / A1 / — | F02 ≥3 |
| F09–F19 Consonantes distintas | F01, F05 | F02 | F17, F25, F38, toda lectura | PA / PA–A1 / A2 / B1 (F34) | F01, F05 ≥3 |
| F12 *r/rr* | F05 | F09 | — | PA / A1–B1 / B1 / — | Ninguna; nunca bloquea |
| F20 Sílaba | F05 | — | F21, F22 | PA / PA / A1 / — | F05 ≥3 |
| F22 Acento | F20 | — | F23, F28 | PA / PA / A1 / — | F20 ≥3 |
| F23 Tilde | F21, F22 | — | F24, G35, G43, G62 | PA / PA–A2 / A2 / B2 (escritura formal) | F22 ≥3 |
| F28 Entonación | F22 | — | F31, F36 | PA / A1 / B1 / C1 | — |
| F32 Reducciones | F29 | F30 | F33 | B1 / B1 / B2 / — (solo comprensión) | — |
| F34 Acentos de México | F31 | F32 | C2.2.1 | B1 / B2 / C1 / C2 | — (solo comprensión) |
| F35 Otras variedades | F15, F17 | F34 | G104 | B2 / B2 / C1 / C2 | — (solo comprensión) |
| F38 Ortografía de dudas | F09–F17 | — | Escritura en todos los niveles | PA / A1 / B1 / — | F17 ≥3 |

### 3.2 Gramática A1–A2
| Concepto | Obligatorios | Recomendados | Dependientes | I / P / Co / Am | Evidencia antes de exigir producción |
|---|---|---|---|---|---|
| G01 Género | — | PA.1.8 | G02, G03, G04, G19 | A1 / A1 / A1–A2 / — | — |
| G02 Número | G01 | — | G04 | A1 / A1 / A1 / — | G01 ≥3 |
| G03 Artículos | G01 | — | G24, G41 | A1 / A1 / A1–A2 / A1.2.4 (generalizaciones) | G01 ≥3 |
| G04 Concordancia | G01, G02 | — | G33, G46 | A1 / A1 / A2 / — | G01, G02 ≥3 |
| G05 Pronombres sujeto | — | PA.1.9.4 | Casi todo el sistema verbal | A1 / A1 / A1 / B1 (P18) | — |
| G06 *ser* | G05 | — | G08, G64, G83 | A1 / A1 / A1 / — | G05 ≥3 |
| G07 *estar* | G05 | — | G08, G20, G22, G32 | A1 / A1 / A1–A2 / — | G05 ≥3 |
| G08 *ser/estar* | G06, G07 | — | — | A1 / A1 / A2–B1 / B1–C1 | G06, G07 ≥3 |
| G09 *tener* | G05 | — | G23 | A1 / A1 / A1 / — | G05 ≥3 |
| G10 *ir* | G05 | — | G14 | A1 / A1 / A1 / — | G05 ≥3 |
| G11 Presente *-ar* | G05 | — | G12, G31, G35 | A1 / A1 / A1–A2 / — | G05 ≥3 |
| G12 Presente *-er/-ir* | G11 | — | G13, G35, G38 | A1 / A1 / A2 / — | G11 ≥3 |
| G13 Irregulares frecuentes | G12 | — | G23, G30, G58 | A1 / A1 / A2 / A2 (G30) | G12 ≥3 |
| G14 *ir a* + inf. | G10 | — | G55 | A1 / A1 / A2 / B1 | G10 ≥3 |
| G15 *gustar* | G05 | — | G26, G42 | A1 / A1 / A2 / A2 | G05 ≥3 |
| G16 Preguntas | G11 | F24, F28 | — | A1 / A1 / A1 / — | G11 ≥3 |
| G17 Negación | G11 | — | G45 | A1 / A1 / A1 / A2 | G11 ≥3 |
| G18 Posesivos | G05 | — | G34 | A1 / A1 / A1 / A2 | G05 ≥3 |
| G19 Demostrativos | G01 | — | — | A1 / A1 / A1 / — | G01 ≥3 |
| G20 *hay/está* | G07 | — | — | A1 / A1 / A1–A2 / — | G07 ≥3 |
| G21 Números | F42 | — | G25 | PA / A1 / A1–A2 / B2 | — |
| G22 Preposiciones de lugar | G07 | — | — | A1 / A1 / A1 / — | G07 ≥3 |
| G23 Perífrasis modales | G09, G13 | — | G49 | A1 / A1 / A2 / A2 | G09, G13 ≥3 |
| G24 *al, del* | G03 | G10 | — | A1 / A1 / A1 / — | G03 ≥3 |
| G25 Hora y fecha | G21 | — | — | A1 / A1 / A2 / — | G21 ≥3 |
| G26 *doler* | G15 | — | — | A1 / A1 / A2 / A2 (G42) | G15 ≥3 |
| G27 *muy/mucho, también/tampoco* | — | G15 | — | A1 / A1 / A1 / — | — |
| G28 Indicaciones (bloques) | — | — | G43 (refuerzo posterior) | A1 / — / — / A2 | Solo comprensión |
| G30 Cambio de raíz | G13 | — | G37, G58 | A2 / A2 / A2–B1 / B1 (subjuntivo) | G13 ≥3 |
| G31 Reflexivos | G11, G12 | — | — | A2 / A2 / A2 / — | G11 ≥3 |
| G32 *estar* + gerundio | G07 | — | G87 | A2 / A2 / A2 / B2 | G07 ≥3 |
| G33 Comparativos | G04 | — | — | A2 / A2 / B1 / — | G04 ≥3 |
| G34 Posesivos tónicos | G18 | — | — | A2 / A2 / A2 / — | G18 ≥3 |
| G35 Pretérito regular | G11, G12 | F23 | G36, G37, G51, G53 | A2 / A2 / A2–B1 / B1 | G11, G12 ≥3 |
| G36 Pretérito irregular | G35 | — | G51, G75 | A2 / A2 / B1 / B2 (G75) | G35 ≥3 |
| G37 Pretérito: cambios | G35, G30 | — | — | A2 / A2 / B1 / — | G35, G30 ≥3 |
| G38 Imperfecto | G12 | G35 | G51, G52, G94 | A2 / A2 / B1 / B1 | G12 ≥3 |
| G39 Marcadores de pasado | — | G35 | G52 | A2 / A2 / B1 / — | — |
| G40 *hace* + tiempo | G35 | — | G87 | A2 / A2 / B1 / B2 | G35 ≥3 |
| G41 Objeto directo | G05, G03 | — | G42, G43, G63 | A2 / A2 / A2–B1 / B1 | G05, G03 ≥3 |
| G42 Objeto indirecto | G41, G15 | — | G63, G69 | A2 / A2 / B1 / B1 | G41, G15 ≥3 |
| G43 Mandatos afirmativos | G41 | G28, F23 | G62 | A2 / A2 / B1 / B1 | G41 ≥3 |
| G44 *por/para* | — | G10 | G70 | A2 / A2 / B1–B2 / B1 | — |
| G45 Indefinidos | G17 | — | — | A2 / A2 / B1 / — | G17 ≥3 |
| G46 *-mente* | G04 | — | — | A2 / A2 / A2 / — | G04 ≥3 |
| G47 *se* en anuncios (bloque) | — | — | G82 (refuerzo posterior) | A1–A2 / — / — / B2 | Solo comprensión |
| G48 *saber/conocer* | G11 | — | — | A2 / A2 / B1 / — | G11 ≥3 |
| G49 Perífrasis de fase | G23 | — | G87 | A2 / A2 / B1 / B2 | G23 ≥3 |
| G50 Prep. + pronombre | G05 | — | — | A2 / A2 / A2 / — | G05 ≥3 |

### 3.3 Gramática B1–C2
| Concepto | Obligatorios | Recomendados | Dependientes | I / P / Co / Am | Evidencia antes de exigir producción |
|---|---|---|---|---|---|
| G51 Pret./imperf. | G35, G36, G38 | G39 | G54, G78, G91 | B1 / B1 / B1–B2 / B2 | G35, G36, G38 ≥3 |
| G52 *soler, ya no* | G38 | G39 | — | B1 / B1 / B1 / — | G38 ≥3 |
| G53 Perfecto compuesto | G35 | — | G54, G80, G88 | B1 / B1 / B1 / B2 | G35 ≥3 |
| G54 Pluscuamperfecto (rec.) | G53, G38 | G51 | G78 | B1 / — / — / B2 | Solo comprensión en B1 |
| G55 Futuro | G14 | — | G56, G57, G71, G80 | B1 / B1 / B1–B2 / B2 | G14 ≥3 |
| G56 Condicional | G55 | — | G76, G94, P12 | B1 / B1 / B2 / C1 | G55 ≥3 |
| G57 *si* + presente | G55 | — | G76 (recomendada) | B1 / B1 / B1 / B2 | G55 ≥3 |
| G58 Presente de subjuntivo | G13, G30 | G11, G12 | G59–G62, G70–G75, G88 | B1 / B1 / B2 / C1 | G13, G30 ≥3 |
| G59 Deseos | G58 | — | G77 | B1 / B1 / B2 / B2 | G58 ≥3 |
| G60 Influencia | G58 | — | G77 | B1 / B1 / B2 / B2 | G58 ≥3 |
| G61 Emoción | G58, G42 | — | G77 | B1 / B1 / B2 / B2 | G58, G42 ≥3 |
| G62 Mandatos negativos | G58, G43 | — | — | B1 / B1 / B2 / — | G58, G43 ≥3 |
| G63 Pronombres dobles | G41, G42 | — | — | B1 / B1 / B2 / — | G41, G42 ≥3 |
| G64 Relativos | G06 | — | G73, G84, G95 | B1 / B1 / B2 / B2–C1 | G06 ≥3 |
| G65 Conectores | — | — | G72, G85 | B1 / B1 / B2 / B2 | — |
| G66 Estilo indirecto (presente) | G05 | — | G81 | B1 / B1 / B2 / B2 | — |
| G67 *creo que* | — | — | G74 | B1 / B1 / B2 / B2 | — |
| G69 *se* accidental | G42 | — | — | B1 / B1 / B2 / — | G42 ≥3 |
| G70 *para que* | G58, G44 | — | G90 | B2 / B2 / C1 / C1 | G58, G44 ≥3 |
| G71 Temporales | G58, G55 | — | G90 | B2 / B2 / C1 / C1 | G58, G55 ≥3 |
| G72 Concesivas | G58, G65 | — | G90 | B2 / B2 / C1 / C1 | G58, G65 ≥3 |
| G73 Relativas con subj. | G64, G58 | — | G90 | B2 / B2 / C1 / C1 | G64, G58 ≥3 |
| G74 Duda | G58, G67 | — | G90 | B2 / B2 / C1 / — | G58, G67 ≥3 |
| G75 Imperfecto de subj. | G36, G58 | — | G76, G77, G79, G100, G102 | B2 / B2 / C1 / C2 | G36, G58 ≥3 |
| G76 *si* irreal | G75, G56 | G57 | G79 | B2 / B2 / C1 / — | G75, G56 ≥3 |
| G77 Correlación | G75, G59 | G60, G61 | G81, G91 | B2 / B2 / C1 / C1 | G75, G59 ≥3 |
| G78 Pluscuamperfecto (prod.) | G54 | G51 | G79, G101 | B2 / B2 / C1 / C2 | G54 introducido; G51 ≥3 |
| G79 *si hubiera… habría* | G75, G78 | G76 | G90 | B2 / B2 / C1 / — | G75, G78 ≥3 |
| G80 Futuro perfecto, prob. | G53, G55 | — | — | B2 / B2 / C1 / — | G53, G55 ≥3 |
| G81 Estilo indirecto (pasado) | G66, G77 | — | G91 | B2 / B2 / C1 / C1 | G66, G77 ≥3 |
| G82 *se* impersonal/pasivo | — | G47 | — | B2 / B2 / C1 / C1 | — |
| G83 Pasiva con *ser* | G06 | — | — | B2 / B2 / C1 / — | G06 ≥3 |
| G84 Relativos complejos | G64 | — | — | B2 / B2 / C1 / — | G64 ≥3 |
| G85 Marcadores argumentativos | G65 | — | G93 | B2 / B2 / C1 / C1 | G65 ≥3 |
| G86 Verbos con preposición | — | — | — | B2 / B2 / C1 / — | — |
| G87 Perífrasis aspectuales | G32 | G40, G49 | — | B2 / B2 / C1 / — | G32 ≥3 |
| G88 Perfecto de subj. | G53, G58 | — | — | B2 / B2 / C1 / — | G53, G58 ≥3 |
| G90 Subjuntivo como sistema | G70–G79 | — | — | C1 / C1 / C1–C2 / C2 | G70–G79 ≥3 |
| G91 Correlación completa | G77, G81 | G51 | — | C1 / C1 / C2 / — | G77, G81 ≥3 |
| G92 Nominalización | — | G85 | C1.3 | C1 / C1 / C1 / C2 | — |
| G93 Reformulación | G85 | — | C1.3 | C1 / C1 / C1 / C2 | G85 ≥3 |
| G94 Atenuación | G56, G38 | P11 | P17 | C1 / C1 / C1 / C2 | G56 ≥3 |
| G95 Hendidas | G64 | — | — | C1 / C1 / C2 / — | G64 ≥3 |
| G96 Orden y foco | — | G95 | — | C1 / C1 / C2 / — | — |
| G100 Futuro de subj. (rec.) | G75 | — | — | C2 / — / — / — | Solo comprensión |
| G101 Tiempos literarios (rec.) | G78 | — | — | C2 / — / — / — | Solo comprensión |
| G102 *-ra/-se* | G75 | — | — | C2 / C2 / C2 / — | G75 ≥3 |
| G104 Variación entre países | G05, G53 | F35 | — | B2 / — / C2 / C2 | Solo comprensión |

### 3.4 Pragmática
| Concepto | Obligatorios | Recomendados | Dependientes | I / P / Co / Am | Evidencia antes de exigir producción |
|---|---|---|---|---|---|
| P02 *tú/usted* | G05 (forma) | P01 | P05, P07, P15, P18 | PA–A1 / A1 / A2 / B1–C1 | G05 ≥3 |
| P05 Pedir con cortesía | P02, P03 | — | P06, P09 | A1 / A1 / A2 / B1 (G56) | P02 ≥3 |
| P09 Invitar y rechazar | P05 | G56 | P12 | A1 / A2 / B1 / C1 | P05 ≥3 |
| P12 Opinión atenuada | G56, P09 | G67 | P13, P14, P17 | B1 / B1 / B2 / C1 | G56 ≥3 |
| P13 Quejarse | P12 | P15 | PR.1.4 | B2 / B2 / C1 / PR | P12 ≥3 |
| P15 Correo formal | P02 | G56, G85 | PR | B2 / B2 / C1 / PR | P02 ≥3 |
| P17 Ironía e implícitos | P12, G94 | P11 | P16 | C1 / C1 / C2 / C2 | Rúbrica (M3) |
| P16 Humor y doble sentido | P17 | — | P20 | C1 / — / C2 / — | Solo comprensión |

---

## 4. Papeles de cada concepto por unidad

Los ocho papeles del mapa (sección 12). *Introducción*, *práctica inicial* y *recuperación* ocurren casi siempre en la misma unidad (la lección GR, el escenario y la comprobación de unidad); por eso se agrupan en una columna. *Revisión* no se fija aquí: la decide el repaso espaciado según la evidencia del estudiante (blueprint §8) y ocurre siempre después de la introducción.

| Concepto | Intro, práctica, recuperación | Consolidación (otra unidad, otro contexto) | Ampliación | Transferencia | Evaluación (curso / nivel) |
|---|---|---|---|---|---|
| F01–F29 | PA.1.1–PA.1.7 | PA.1.8, PA.1.9, A1.1.1 | A1.1.6 (F40), A2.2.1 (F23 en el pretérito) | Toda lectura en voz alta | PA.1.9.6 |
| G01–G03 | A1.1.2 | A1.1.4, A1.1.5 | A1.2.4 (artículo en generalizaciones) | A1.2.2 | A1.1.8.4, A1.2.9.4 |
| G04 | A1.1.4 | A1.2.7, A2.1.4 | — | A1.1.8 | A1.1.8.4 |
| G05 / P02 | A1.1.1 | A1.1.7, A1.2.2 | B1.2.5, C1.2.4 | Todos los escenarios | A1.1.8.4 |
| G06 | A1.1.1, A1.1.4 | A1.1.7 | — | A1.1.8 | A1.1.8.4 |
| G07 | A1.1.5, A1.1.7 | A1.2.5, A2.1.3 | — | A1.2.5.5 | A1.1.8.4 |
| G08 | A1.1.7 | A1.1.8, A1.2.7, A2.1.5 | B1 (adjetivos con cambio de sentido) | A1.2.9.3 | A1.1.8.4, A1.2.9.4 |
| G09 | A1.1.3 | A1.2.7 | — | A1.1.8 | A1.1.8.4 |
| G10, G24 | A1.2.5 | A1.2.6 | — | A1.2.9.3 | A1.2.9.4 |
| G11 | A1.1.6 | A1.2.1, A2.1.1 | A2.1.2 (G30) | A1.1.8 | A1.1.8.4 |
| G12, G13 | A1.2.1 | A1.2.2, A1.2.4 | A2.1.2 | A1.2.9.3 | A1.2.9.4 |
| G14 | A1.2.6 | A1.2.7, A2.1.5 | B1.2.1 | A1.2.9.2 | A1.2.9.4 |
| G15, G27 | A1.2.4 | A1.2.8 (G26), A2.3.2 | A2.3.2 (G42) | A1.2.9.2 | A1.2.9.4 |
| G16, G17 | A1.1.6 | A1.1.7, A1.2.2 | A2.3.4 (G45) | Todos los escenarios | A1.1.8.4 |
| G18 | A1.1.2 | A1.1.5 | A2.1.5 (G34) | A1.1.8 | A1.1.8.4 |
| G19, G21 | A1.2.3 | A1.2.2 (precios) | A2.2.5 (años) | A1.2.9.3 | A1.2.9.4 |
| G20, G22 | A1.1.5 | A1.2.5 | — | A1.2.5.5 | A1.1.8.4 |
| G23 | A1.2.6 | A1.2.8, A2.1.2 | A2.2.5 (G49) | A1.2.9.2 | A1.2.9.4 |
| G25 | A1.1.3, A1.1.6 | A1.2.6 | A2.3.4 | A2.3.4.5 | A1.1.8.4 |
| G30 | A2.1.2 | A2.1.3, A2.2.3 (G37) | B1.3.1 (G58) | A2.1.5 | A2.1.5.6 |
| G31, G46 | A2.1.1 | A2.1.3, A2.3.3 | — | A2.1.5 | A2.1.5.6 |
| G32 | A2.1.3 | A2.1.5 | B2.3.4 (G87) | A2.3.6.3 | A2.1.5.6 |
| G33 | A2.1.4 | A2.2.4, B1.1.2 | — | A2.1.5 | A2.1.5.6 |
| G35 | A2.2.1 | A2.2.2, A2.2.3 | B1.1.1 (G51) | A2.3.6.2 | A2.2.5.5 |
| G36 | A2.2.2 | A2.2.3, A2.2.5 | B2.2.1 (base de G75) | A2.3.6.2 | A2.2.5.5 |
| G38 | A2.2.4 | A2.2.5 | B1.1.1, B1.1.2 | A2.3.6.2 | A2.2.5.5 |
| G40 | A2.2.3 | A2.2.5 | B2.3.4 (G87) | B1.1.1 | A2.2.5.5 |
| G41 | A2.3.1 | A2.3.2, A2.3.3 | B1.3.4 (G63) | A2.3.6.3 | A2.3.5.5 |
| G42 | A2.3.2 | A2.3.3, A2.3.5 | B1.1.4 (G69), B1.3.4 | A2.3.6.3 | A2.3.5.5 |
| G43 | A2.3.3 | A2.3.5, B1.2.2 | B1.3.4 (G62) | A2.3.6.3 | A2.3.5.5 |
| G44 | A2.3.4 | A2.3.5, B1.2.5 | B2.1.1 (G70) | B1 escenarios | A2.3.5.5 |
| G45, G48 | A2.3.4, A2.1.5 | B1.2.3 | — | A2.3.6 | A2.3.6.4 |
| G51 | B1.1.1 | B1.1.2, B1.1.4, B1.1.5 | B2.2.3 (con G78) | B1.3.6.3, C1.1.3.3 | B1.1.5.4, B1.3.6.4 |
| G53 | B1.1.3 | B1.1.5, B1.2.5 | B2.2.5 (G80, G88) | B1.3.6.2 | B1.1.5.4 |
| G55 | B1.2.1 | B1.2.2, B1.2.5 | B2.2.5 (G80) | B1.3.6.2 | B1.2.5.4 |
| G56 | B1.2.2 | B1.2.5, B1.3.2 | B2.2.1 (G76), C1.2.1 (G94) | B2.3.3 | B1.2.5.4 |
| G58–G60 | B1.3.1, B1.3.2 | B1.3.3, B1.3.5 | B2.1 (todas las cláusulas) | B1.3.6.3 | B1.3.5.5, B1.3.6.4 |
| G61 | B1.3.3 | B1.3.5 | B2.2.2 (G77) | B1.3.6.3 | B1.3.6.4 |
| G62, G63 | B1.3.4 | B1.3.5 | — | B1.3.6.3 | B1.3.6.4 |
| G64 | B1.2.4 | B1.2.5 | B2.1.4 (G73), B2.3.4 (G84) | B1.3.6.2 | B1.2.5.4 |
| G65 / G67 | B1.2.3 | B1.2.4, B1.2.5 | B2.1.3, B2.1.5, B2.1.6 | B1.3.6.2 | B1.2.5.4 |
| G66 | B1.3.5 | B1.3.6 | B2.3.1 (G81) | B2.3.1.3 | B1.3.6.4 |
| G69 | B1.1.4 | B1.1.5 | — | B1.3.6.3 | B1.1.5.4 |
| G70–G74 | B2.1.1–B2.1.5 | B2.1.6, B2.3.3 | C1.1.2 (G90) | B2.3.6.2 | B2.1.6.5, B2.3.6.4 |
| G75, G76 | B2.2.1 | B2.2.2, B2.2.4 | C2.1.2 (G102) | B2.3.6.2 | B2.2.5.3 |
| G77 | B2.2.2 | B2.3.1 | C1.1.3 (G91) | B2.3.6.2 | B2.2.5.3 |
| G78, G79 | B2.2.3, B2.2.4 | B2.2.5 | C1.1.3 | B2.3.6.2 | B2.2.5.3 |
| G81 | B2.3.1 | B2.3.4 | C1.1.3 | B2.3.6.3 | B2.3.5.5 |
| G82, G83 | B2.3.2 | B2.3.4 | C1.3.4 | B2.3.6.2 | B2.3.5.5 |
| G85 | B2.1.6 | B2.3.3, B2.3.4 | C1.1.4 (G93), C1.3.1 | B2.3.6.2 | B2.1.6.5 |
| G90–G96 | C1.1.2–C1.1.5 | C1.2, C1.3 | C2.1 | C1.3.1, C1.3.4 | C1.1.5.4, C1.3.5 |
| P17, G94 | C1.2.1 | C1.2.4, C1.2.5 | C2.1.1 | C1.3.5 | C1.2.5.4 |

Los conceptos léxicos siguen la regla 5 del mapa (sección 12.2): reaparecen como exposición en al menos dos unidades posteriores del mismo nivel; el ítem 10 generará su tabla a partir del currículo en datos.

---

## 5. Secuencia recomendada

Es el orden que propone el selector del siguiente paso cuando el estudiante no elige otra cosa. Dentro de cada fila, las unidades entre corchetes pueden alternarse.

| Paso | Unidades | Por qué en este orden |
|---|---|---|
| 1 | PA.1.1 → PA.1.2 → PA.1.3 → PA.1.4 → PA.1.5 | Sonidos antes que letras complejas; sílaba antes que acento; acento antes que tilde |
| 2 | [PA.1.6, PA.1.7] → PA.1.8 → PA.1.9 | Leer y escribir antes que vocabulario con imagen; los saludos al final para cerrar con comunicación |
| 3 | A1.1.1 → A1.1.2 → A1.1.3 | Identidad, familia y datos; *ser*, género, números |
| 4 | A1.1.4 → A1.1.5 → A1.1.6 → A1.1.7 → A1.1.8 | Concordancia antes que describir la casa; *estar* de lugar antes que *estar* de estado; *ser/estar* al final del curso |
| 5 | A1.2.1 → A1.2.2 → A1.2.3 | Presente completo y comida antes de pedir y comprar |
| 6 | A1.2.4 → A1.2.5 → A1.2.6 | *gustar* antes que *doler*; *ir* antes que *ir a* |
| 7 | [A1.2.7, A1.2.8] → A1.2.9 | Paralelas: clima y salud no dependen entre sí |
| 8 | A2.1.1 → A2.1.2 → [A2.1.3, A2.1.4] → A2.1.5 | Cambio de raíz pronto, porque lo necesitan G37 y G58 |
| 9 | A2.2.1 → A2.2.2 → A2.2.3 → A2.2.4 → A2.2.5 | Pretérito antes que imperfecto, para que el contraste de B1 tenga las dos formas |
| 10 | A2.3.1 → A2.3.2 → A2.3.3 → [A2.3.4, A2.3.5] → A2.3.6 | Objeto directo antes que indirecto antes que mandatos con pronombres |
| 11 | B1.1.1 → B1.1.2 → [B1.1.3, B1.1.4] → B1.1.5 | El contraste de pasados primero; experiencias y anécdotas lo consolidan |
| 12 | B1.2.1 → B1.2.2 → [B1.2.3, B1.2.4] → B1.2.5 | Futuro antes que condicional |
| 13 | B1.3.1 → [B1.3.2, B1.3.3] → B1.3.4 → B1.3.5 → B1.3.6 | Forma del subjuntivo antes que sus usos; mandatos negativos después del subjuntivo |
| 14 | [B2.1.1, B2.1.2, B2.1.3, B2.1.4, B2.1.5] → B2.1.6 | Las cláusulas con subjuntivo son paralelas entre sí; el debate las integra |
| 15 | B2.2.1 → B2.2.2 → B2.2.3 → B2.2.4 → B2.2.5 | Imperfecto de subjuntivo y pluscuamperfecto antes que su combinación |
| 16 | B2.3.1 → [B2.3.2, B2.3.3, B2.3.4] → B2.3.5 → B2.3.6 | Estilo indirecto antes de trabajar noticias |
| 17 | C1.1 → C1.2 → C1.3 (C1.3.3 y C1.3.4 pueden ir antes de C1.2) | Precisión antes que implícito; el ensayo usa ambos |
| 18 | C2.1 ↔ C2.2 → C2.2.5 | Los dos cursos son casi paralelos; el proyecto final los integra |
| Paralelo | PR.1 desde B1.2; PR.2 desde B2.1 | Recorrido profesional según objetivo del estudiante |

**Cuándo el selector se aparta de esta secuencia** (blueprint §4.4, §4.6): cuando hay repaso vencido, cuando falta evidencia de un prerrequisito obligatorio (propone el refuerzo antes de seguir) o cuando el estudiante elige otra unidad. Nunca por razones de gamificación.

---

## 6. Contenido paralelo

| Contenido | Puede ir en paralelo con | Condición |
|---|---|---|
| PA.1.6 (leer) y PA.1.7 (escribir) | Entre sí | F01–F23 introducidos |
| A1.2.7 (clima y ropa) y A1.2.8 (salud) | Entre sí | A1.2.4 hecho (para *doler*) |
| A2.1.3 (*estar* + gerundio) y A2.1.4 (comparar) | Entre sí | A2.1.2 hecho |
| A2.1 completo | A2.2.1–A2.2.2 | A2.1.2 recomendado antes de A2.2.3 |
| B1.1.3 y B1.1.4 | Entre sí | B1.1.1 hecho |
| B1.2 | B1.1 | B1.2 no depende del pasado |
| B2.1.1–B2.1.5 | Entre sí | G58 en etapa ≥3 |
| C1.3.3 (literatura) y C1.3.4 (académico) | C1.2 | C1.1 hecho |
| C2.1 y C2.2.1–C2.2.4 | Entre sí | C1 hecho |
| Recorrido profesional | Camino principal desde B1.2 | Objetivo laboral declarado |
| Biblioteca de lectura amplia (M4) | Todo, desde A2 | Textos con 98 % de cobertura para el estudiante |
| Journal | Todo, desde A1.1.6 | Preguntas ligadas a la unidad actual |
| Mazos de *Vocabulario* | Todo | Abiertos siempre; su evidencia entra al mismo sistema |

---

## 7. Puntos de validación

### 7.1 Puntos de evidencia en la secuencia
Lugares donde el sistema comprueba la evidencia de los prerrequisitos obligatorios antes de proponer lo siguiente. No bloquean (M2): si falta evidencia, el selector propone un refuerzo y explica por qué.

| Antes de | Comprobar | Si falta |
|---|---|---|
| A1.1.1 (sin Pre-A1) | Comprobación para saltar (PA.1.9.6, D3) | Proponer las unidades de Pre-A1 con fallos |
| A1.1.7 (*ser/estar*) | G06 y G07 en etapa ≥3 | Repaso de A1.1.4 y A1.1.5 |
| A2.1.2 (cambio de raíz) | G11–G13 en etapa ≥3 | Refuerzo de A1.2.1 |
| A2.2.1 (pretérito) | G11, G12 ≥3; F23 introducido | Refuerzo de presente y de tildes |
| A2.3.1 (pronombres) | G05, G03 ≥3 | Repaso de A1.1 |
| B1.1.1 (pret./imperf.) | G35, G36, G38 ≥3 | Refuerzo de A2.2 |
| B1.3.1 (subjuntivo) | G13, G30 ≥3 | Refuerzo de A2.1.2 |
| B1.3.4 (pronombres dobles) | G41, G42 ≥3 | Refuerzo de A2.3.1–A2.3.2 |
| B2.1 (cláusulas) | G58 ≥3 | Refuerzo de B1.3.1 |
| B2.2.1 (imperf. de subj.) | G36, G58 ≥3 | Refuerzo de A2.2.2 y B1.3.1 |
| C1 | Objetivos de B2 con evidencia o en curso por habilidad | El nivel mostrado no cambia (M2) |

### 7.2 Puntos de validación por especialistas
| Momento | Qué se valida | Ver mapa |
|---|---|---|
| Antes del ítem 9 (audio) | Grabaciones y descripción de sonidos de Pre-A1 | 15.1 |
| Antes del ítem 10 (currículo en datos) | Asignación de gramática a niveles; etiquetas de registro de Pre-A1–A2 | 15.1 |
| Antes del ítem 12 (Pre-A1 publicado) | Comprobación para saltar Pre-A1 | 15.1 |
| Antes de publicar B1 | Rúbricas M3; acentos de México (F34) | 15.1 |
| Antes de publicar C1 | Albur, doble sentido, tabú; selección literaria | 15.1, 15.2 |
| Antes de publicar C2 | Variación dentro de México y lenguas originarias | 15.1 |

---

## 8. Cómo mantener este documento

- **Agregar una relación:** añadir la arista al grafo de su área con el tipo correcto (1.1) y la fila o columna en la sección 3. Si es obligatoria, revisar que el concepto prerrequisito se enseñe antes en la secuencia (sección 5).
- **Agregar un concepto:** usar el siguiente código libre de su serie (los reservados se indican en el mapa, 10.2) y darle sus papeles en la sección 4.
- **Nunca renumerar** códigos ni identificadores ya publicados (Tarjeta 02 §7.5).
- **Comprobación automática futura:** cuando el currículo esté en datos (ítem 10), una prueba puede verificar que no haya ciclos en las relaciones obligatorias y que cada prerrequisito obligatorio se introduzca antes en la secuencia recomendada. Este documento es la especificación de esa prueba.
