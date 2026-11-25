# Sobremesa — Diagrama de arquitectura (Tarjeta 02)

**Fecha:** 24 de noviembre de 2026
**Acompaña a:** [`SOBREMESA_REQUISITOS_DEL_PRODUCTO.md`](SOBREMESA_REQUISITOS_DEL_PRODUCTO.md) (sección 20).
**Formato:** Mermaid. GitHub lo muestra como diagrama; para editarlo basta cambiar el texto.

Este documento no implementa nada. **Los componentes propuestos no existen todavía.**

## Leyenda

| Estilo | Significado |
|---|---|
| Verde, borde continuo | **Existe y está verificado** (auditoría aprobada) |
| Amarillo, borde continuo | **Existe con errores o parcial** |
| Azul, borde discontinuo | **Propuesto**: no existe |
| Gris, borde punteado | **Necesita evaluación** (proveedor o tecnología sin decidir) |

Las flechas indican el flujo de información; las flechas punteadas, una dependencia que todavía no existe.

---

## 1. Arquitectura general

```mermaid
flowchart TB
  classDef existe fill:#e3efd9,stroke:#4f6b2f,color:#1f2a12
  classDef parcial fill:#fbefd0,stroke:#a67a12,color:#3a2a05
  classDef propuesto fill:#e1ebf3,stroke:#2f5d78,color:#10232e,stroke-dasharray:6 4
  classDef evaluar fill:#eeeeee,stroke:#777777,color:#222222,stroke-dasharray:2 3

  Estudiante((Estudiante))

  subgraph Cliente["Navegador · React 19 + TanStack Router"]
    direction TB
    Nav["Navegación<br/>Explore · Journal · Me"]:::propuesto
    NavHoy["Navegación actual<br/>Mazos · Progreso"]:::existe
    Estudio["Estudio de mazos<br/>/estudiar/$deckSlug"]:::parcial
    Reproductor["Reproductor de lecciones<br/>+ registro de tipos de actividad"]:::propuesto
    PanelTutor["Panel del tutor<br/>(en escenarios y Journal)"]:::propuesto
    JournalUI["Journal"]:::propuesto
    MeUI["Me: Progreso y Ajustes"]:::propuesto
    ProgresoHoy["/progreso actual"]:::parcial
    Audio["Reproductor de audio<br/>+ grabar y comparar (local)"]:::propuesto
    FirebaseCli["Firebase Auth (cliente)"]:::existe
  end

  subgraph Servidor["Funciones de servidor · TanStack Start en Netlify"]
    direction TB
    Validacion["functions.ts<br/>validación de entradas"]:::existe
    AuthSrv["auth.server.ts<br/>verifica tokens"]:::existe
    ProgSrv["progress.server.ts<br/>progreso, racha, fusión"]:::parcial
    ContentSrv["content.server.ts<br/>contenido por lección"]:::propuesto
    Grading["grading.server.ts<br/>corrector"]:::propuesto
    Evidence["evidence.server.ts<br/>evidencia → etapa → dominio"]:::propuesto
    Review["review.server.ts<br/>repaso por concepto"]:::propuesto
    NextStep["next-step.server.ts<br/>siguiente paso"]:::propuesto
    LessonSrv["lesson.server.ts<br/>avance y reanudación"]:::propuesto
    JournalSrv["journal.server.ts"]:::propuesto
    TutorGw["tutor.server.ts<br/>pasarela: contexto, validación"]:::propuesto
    Adapters["adapters/<br/>IA · audio · voz"]:::propuesto
  end

  subgraph Contenido["Contenido versionado en el repositorio"]
    direction TB
    Decks["Mazos y tarjetas<br/>src/lib/decks*.ts<br/>6,697 ids permanentes"]:::existe
    Curriculo["Currículo<br/>nivel → unidad → objetivo → concepto<br/>+ prerrequisitos"]:::propuesto
    Lecciones["Lecciones y actividades<br/>lecturas, diálogos, escenarios"]:::propuesto
    Validador["Validador de contenido (CI)"]:::propuesto
    Manifiesto["Manifiesto de multimedia"]:::propuesto
  end

  subgraph Datos["Netlify Database · Postgres"]
    direction TB
    TablasHoy["learners · accounts<br/>card_progress · review_events"]:::existe
    TablasNuevas["evidence_events · concept_state<br/>lesson_progress · learner_preferences<br/>consents · journal_* · tutor_*"]:::propuesto
  end

  subgraph Externos["Servicios externos"]
    direction TB
    Firebase["Firebase Auth"]:::existe
    Netlify["Netlify hosting y CDN"]:::existe
    CDN["Almacén de audio e imágenes"]:::evaluar
    TTS["Voces sintéticas es-MX<br/>+ grabaciones nativas (Pre-A1)"]:::evaluar
    LLM["Proveedor de IA"]:::evaluar
    STT["Reconocimiento de voz /<br/>evaluación fonética"]:::evaluar
  end

  Estudiante --> Nav
  Estudiante --> NavHoy
  NavHoy --> Estudio
  NavHoy --> ProgresoHoy
  Nav --> Reproductor
  Nav --> JournalUI
  Nav --> MeUI
  Nav --> Estudio
  Reproductor --> PanelTutor
  JournalUI --> PanelTutor
  Reproductor --> Audio
  FirebaseCli --> Firebase

  Estudio --> Validacion
  ProgresoHoy --> Validacion
  Validacion --> ProgSrv
  Validacion --> AuthSrv
  AuthSrv --> TablasHoy
  ProgSrv --> TablasHoy
  Decks -. "hoy: todo en el paquete del cliente (T1)" .-> Estudio

  Reproductor -.-> LessonSrv
  Reproductor -.-> Grading
  Grading -.-> Evidence
  LessonSrv -.-> ContentSrv
  ContentSrv -.-> Curriculo
  ContentSrv -.-> Lecciones
  ContentSrv -.-> Decks
  Evidence -.-> TablasNuevas
  Review -.-> TablasNuevas
  Review -. "lee como fuerza inicial" .-> TablasHoy
  NextStep -.-> Review
  NextStep -.-> LessonSrv
  NextStep -.-> Curriculo
  MeUI -.-> ProgSrv
  ProgSrv -.-> TablasNuevas
  JournalUI -.-> JournalSrv
  JournalSrv -.-> TablasNuevas
  PanelTutor -.-> TutorGw
  TutorGw -.-> Curriculo
  TutorGw -.-> Evidence
  TutorGw -.-> Adapters
  Adapters -.-> LLM
  Adapters -.-> STT
  Audio -.-> CDN
  Manifiesto -.-> CDN
  TTS -. "producción previa, no en vivo" .-> CDN
  Validador -.-> Curriculo
  Validador -.-> Lecciones
  Netlify --> Servidor
```

### Explicación de los componentes

| Componente | Estado | Qué hace | Se conecta con |
|---|---|---|---|
| Navegación actual (Mazos · Progreso) | Existe | Dos enlaces y el menú de cuenta | Estudio de mazos, `/progreso` |
| Navegación Explore · Journal · Me | Propuesto | Tres pestañas que agrupan las pantallas del blueprint (requisitos §5) | Reproductor, Journal, Me, mazos |
| Estudio de mazos | Existe, parcial | Tarjetas y opción múltiple; hoy infla el dominio (E1, E2) | `functions.ts` → `progress.server.ts` |
| Reproductor de lecciones | Propuesto | Una actividad a la vez; cada tipo declara su corrector | Avance, corrector, audio, panel del tutor |
| Panel del tutor | Propuesto | Conversación dentro de un escenario o del Journal | Pasarela del tutor |
| `functions.ts`, `auth.server.ts` | Existe | Validación y verificación de tokens | Base de datos |
| `progress.server.ts` | Existe, parcial | Progreso, racha (se reinicia hoy, E3), fusión de cuentas | Tablas actuales; en el futuro también las nuevas |
| `content.server.ts` | Propuesto | Envía solo el contenido de la lección o del mazo (resuelve T1) | Currículo, lecciones, mazos |
| `grading.server.ts` | Propuesto | Corrige en el servidor para que la evidencia sea confiable | Evidencia |
| `evidence.server.ts` | Propuesto | Guarda evidencia de solo agregar y actualiza etapa y dominio en la misma transacción | `evidence_events`, `concept_state` |
| `review.server.ts` | Propuesto | Cola de repaso por concepto y dirección; lee `card_progress` como fuerza inicial | Tablas nuevas y actuales |
| `next-step.server.ts` | Propuesto | Elige la única acción recomendada | Repaso, avance, currículo |
| `journal.server.ts` | Propuesto | Entradas, versiones, permisos | Tablas del Journal |
| `tutor.server.ts` | Propuesto | Arma el contexto mínimo, llama al proveedor, valida contra el currículo | Currículo, evidencia, adaptadores |
| `adapters/` | Propuesto | Aísla cada proveedor para poder cambiarlo | IA, voz |
| Mazos y tarjetas | Existe | Banco de vocabulario; sus ids son los ids de concepto | Contenido por lección |
| Currículo, lecciones, validador, manifiesto | Propuesto | Datos versionados y revisados en PR | Servidor, CI, CDN |
| Tablas actuales | Existe | `learners`, `accounts`, `card_progress`, `review_events` | Se conservan sin cambios |
| Tablas nuevas | Propuesto | Requieren autorización (R1–R6) | — |
| Firebase, Netlify | Existe | Cuentas; hosting, funciones, base de datos, CDN | — |
| Almacén de multimedia, voces, IA, voz | Necesita evaluación | R15–R18 | Solo desde el servidor o en producción previa |

---

## 2. Estudiante, tutor y currículo

El tutor nunca decide qué se enseña. Lee el currículo y la evidencia, y solo escribe evidencia por tipos de actividad definidos.

```mermaid
flowchart LR
  classDef propuesto fill:#e1ebf3,stroke:#2f5d78,color:#10232e,stroke-dasharray:6 4
  classDef evaluar fill:#eeeeee,stroke:#777777,color:#222222,stroke-dasharray:2 3

  E((Estudiante)) -->|mensaje| T["Pasarela del tutor"]:::propuesto
  C["Currículo<br/>conceptos permitidos,<br/>explicaciones validadas"]:::propuesto -->|solo lectura| T
  EV["Estado por concepto<br/>etapas, errores recurrentes"]:::propuesto -->|solo lectura| T
  P["Preferencias<br/>tú/usted, idioma"]:::propuesto -->|solo lectura| T
  J["Entrada del Journal"]:::propuesto -. "solo con permiso" .-> T
  T -->|"contexto mínimo<br/>(sin correo, uid ni IP)"| L["Proveedor de IA"]:::evaluar
  L -->|respuesta| V{"Validación contra<br/>el currículo"}:::propuesto
  V -->|pasa| E
  V -->|"falla: un reintento,<br/>luego mensaje genérico"| E
  T -->|"evidencia: turno de conversación<br/>(nunca dominio directo)"| EV
  T -->|resumen de memoria| M[(tutor_memory)]:::propuesto
```

---

## 3. Aprendizaje, evaluación y progreso

Cada intento produce evidencia. El estado y el dominio se derivan de la evidencia; el progreso solo los lee.

```mermaid
sequenceDiagram
  autonumber
  actor A as Estudiante
  participant R as Reproductor de lecciones
  participant G as Corrector (servidor)
  participant EV as Evidencia (servidor)
  participant DB as Postgres
  participant N as Siguiente paso
  participant PR as Progreso (Me)

  A->>R: responde una actividad
  R->>G: respuesta + id de actividad + ¿usó ayuda?
  G->>G: compara con respuestas válidas (acentos, variantes)
  G->>EV: resultado, concepto(s), habilidad, tipo, etapa
  EV->>DB: INSERT evidence_events (solo agregar)
  EV->>DB: UPDATE concept_state (misma transacción)
  Note over EV,DB: Opción múltiple, ayuda y repeticiones<br/>nunca cuentan para el dominio
  EV-->>R: retroalimentación con la razón
  R->>DB: lesson_progress (actividad completada)
  A->>N: termina o sale de la lección
  N->>DB: lee avance, estado, vencidos
  N-->>A: una acción recomendada
  A->>PR: abre Me → Progreso
  PR->>DB: lee concept_state y objetivos
  PR-->>A: Nuevo · Practicando · Lo entiendo · Lo uso
```

---

## 4. Modelo de datos

Las cuatro tablas de la izquierda **existen**. Las demás son **propuestas** y requieren autorización (requisitos §21, R1–R6). Ninguna tabla existente cambia.

```mermaid
erDiagram
  learners ||--o| accounts : "existe"
  learners ||--o{ card_progress : "existe"
  learners ||--o{ review_events : "existe"
  learners ||--o{ evidence_events : "propuesto R1"
  learners ||--o{ concept_state : "propuesto R1"
  learners ||--o{ lesson_progress : "propuesto R3"
  learners ||--o| learner_preferences : "propuesto R5"
  learners ||--o{ consents : "propuesto R6"
  learners ||--o{ journal_entries : "propuesto R4"
  journal_entries ||--o{ journal_versions : "propuesto R4"
  journal_versions ||--o{ journal_feedback : "propuesto R4"
  learners ||--o{ tutor_sessions : "propuesto R5"
  tutor_sessions ||--o{ tutor_messages : "propuesto R5"
  learners ||--o| tutor_memory : "propuesto R5"

  learners {
    text id PK
    date last_studied_on
    int streak_days
    int longest_streak_days
  }
  card_progress {
    text learner_id FK
    text card_id "= id de concepto"
    int box "fuerza de repaso"
    timestamp due_at
  }
  evidence_events {
    text learner_id FK
    text concept_id
    text direction "receptiva | productiva"
    text skill
    text activity_type
    int stage
    bool result
    bool help_used
    text error_tag
    text content_version
    date local_day
  }
  concept_state {
    text learner_id FK
    text concept_id
    text direction
    int stage
    int review_strength
    timestamp due_at
    timestamp mastered_at
    bool needs_reinforcement
  }
  lesson_progress {
    text learner_id FK
    text lesson_id
    text status
    int current_activity
    text content_version
  }
```

Los ids de contenido (conceptos, lecciones, actividades) y sus alias viven en el repositorio, no en la base de datos. Por eso el diagrama no tiene tablas de currículo.

---

## 5. Dependencias de construcción (blueprint §14)

```mermaid
flowchart LR
  classDef curso fill:#fbefd0,stroke:#a67a12,color:#3a2a05
  classDef propuesto fill:#e1ebf3,stroke:#2f5d78,color:#10232e,stroke-dasharray:6 4

  F0["Fase 0<br/>ítems 1–5<br/>honestidad y seguridad"]:::curso --> T6["6 Pruebas y CI"]:::propuesto
  T6 --> T7["7 Contenido<br/>desde el servidor"]:::propuesto
  T6 --> T9["9 Audio"]:::propuesto
  T7 --> T10["10 Currículo<br/>+ Pre-A1"]:::propuesto
  T8["8 Contenido<br/>mexicano"]:::propuesto
  T10 --> T11["11 Evidencia"]:::propuesto
  T9 --> T12["12 Motor de lecciones<br/>+ Pre-A1"]:::propuesto
  T11 --> T12
  T12 --> T13["13 Inicio con<br/>un solo paso"]:::propuesto
  T12 --> T14["14 Producción<br/>y escritura"]:::propuesto
  T12 --> T16["16 Repaso v2"]:::propuesto
  T9 --> T18["18 Escucha"]:::propuesto
  T12 --> T19["19 Lectura"]:::propuesto
  T14 --> T22["22 Escenarios"]:::propuesto
  T18 --> T22
  T14 --> T25["25 Journal"]:::propuesto
  T24["24 Ajustes<br/>y privacidad"]:::propuesto --> T25
  T22 --> T26["26 Tutor de IA"]:::propuesto
  T25 --> T26
  T11 --> T26
```

Solo se muestran las dependencias principales; la tabla completa está en la sección 22 de los requisitos.
