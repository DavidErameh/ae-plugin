# 📘 Auto Captions Documentation Guide

> **Version:** 2.0  
> **Last Updated:** January 7, 2026

---

## 1. Overview

### Purpose

This documentation suite provides a comprehensive, implementation-ready blueprint for the **Auto Captions** Adobe After Effects plugin. It guides both human developers and AI agents through the entire project lifecycle.

### Target Audience

| Audience                 | Usage                                          |
| ------------------------ | ---------------------------------------------- |
| **AI Agents**            | Code generation, architectural decisions       |
| **Developers**           | Implementation, debugging, feature development |
| **Product Stakeholders** | Feature scope, roadmap, monetization           |

---

## 2. Documentation Map

### Quick Navigation

```
AUTO CAPTIONS DOC/
│
├── 📘 00_DOCUMENTATION_GUIDE.md    ← YOU ARE HERE (Start Point)
├── 📋 01_PRODUCT_OVERVIEW.md       ← What & Why (PRD)
├── 🔧 02_TECH_STACK.md             ← Technologies & Dependencies
├── 🚀 02.5_QUICK_START.md          ← Developer Setup Guide
├── 🎨 03_DESIGN.md                 ← UI/UX Specifications
├── 🏗️ 04_ARCHITECTURE.MD           ← System Design & Data Flow
├── 📦 05_DEPLOYMENT.md             ← Build & Distribution
├── ⭐ 06_CORE_FEATURES.MD          ← Feature Specifications (Summary)
├── 💰 07_MONETISATION.md           ← Business Strategy
│
└── 📂 AUTO_CAPTIONS_CORE_FEATURES/ ← DETAILED Feature Specs
    ├── MASTER_README.md            ← Feature overview & roadmap
    ├── CORE_FEATURES/              ← Feature implementations
    │   ├── 00_Foundation_Features.md   ← V1 Core (Audio, Layers)
    │   ├── 01_Visual_Preset_Library.md
    │   ├── 02_Interactive_Style_Editor.md
    │   ├── 03_Quick_Preset_Switching.md
    │   ├── 04_Animation_System.md
    │   └── 05_Import_Export_System.md
    ├── ANIMATIONS/                 ← Animation specifications
    ├── STYLE_PRESETS/              ← Default preset configs
    └── UI_UX_SPECS/                ← Design system details
```

---

## 3. Reading Order by Role

### 🆕 New to the Project? (Full Onboarding)

```
1. 00_DOCUMENTATION_GUIDE.md  → Orientation (You're here!)
2. 01_PRODUCT_OVERVIEW.md     → Understand the product
3. 02_TECH_STACK.md           → Know the technologies
4. 02.5_QUICK_START.md        → Set up development environment
5. 04_ARCHITECTURE.MD         → Understand system design
6. 06_CORE_FEATURES.MD        → Feature summary
```

### 👨‍💻 Developer Starting Implementation?

```
1. 02.5_QUICK_START.md        → Get running locally
2. 04_ARCHITECTURE.MD         → Understand data flow
3. AUTO_CAPTIONS_CORE_FEATURES/
   └── CORE_FEATURES/00_Foundation_Features.md  → V1 Core
   └── CORE_FEATURES/01_Visual_Preset_Library.md → V2 Features
```

### 🎨 Designer Reviewing UI?

```
1. 03_DESIGN.md               → UI/UX specifications
2. AUTO_CAPTIONS_CORE_FEATURES/
   └── UI_UX_SPECS/           → Detailed design system
   └── STYLE_PRESETS/         → Preset configurations
```

### 🐛 Debugging an Issue?

```
1. 04_ARCHITECTURE.MD         → Trace data flow
2. AUTO_CAPTIONS_CORE_FEATURES/
   └── CORE_FEATURES/00_Foundation_Features.md → Core tech specs
```

---

## 4. Quick-Reference Paths

| "I need to..."             | Go to...                                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Install the project**    | [02.5_QUICK_START.md](./02.5_QUICK_START.md)                                                                       |
| **Understand the product** | [01_PRODUCT_OVERVIEW.md](./01_PRODUCT_OVERVIEW.md)                                                                 |
| **Add a new feature**      | [06_CORE_FEATURES.MD](./06_CORE_FEATURES.MD) → then [AUTO_CAPTIONS_CORE_FEATURES/](./AUTO_CAPTIONS_CORE_FEATURES/) |
| **Fix a bug**              | [04_ARCHITECTURE.MD](./04_ARCHITECTURE.MD) to trace data flow                                                      |
| **Build for release**      | [05_DEPLOYMENT.md](./05_DEPLOYMENT.md)                                                                             |
| **Understand animations**  | [AUTO_CAPTIONS_CORE_FEATURES/ANIMATIONS/](./AUTO_CAPTIONS_CORE_FEATURES/ANIMATIONS/)                               |
| **View style presets**     | [AUTO_CAPTIONS_CORE_FEATURES/STYLE_PRESETS/](./AUTO_CAPTIONS_CORE_FEATURES/STYLE_PRESETS/)                         |
| **Check design system**    | [AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/](./AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/)                             |

---

## 5. Document Summaries

### Foundation Documents

| Document                                           | Purpose          | Key Content                                             |
| -------------------------------------------------- | ---------------- | ------------------------------------------------------- |
| [01_PRODUCT_OVERVIEW.md](./01_PRODUCT_OVERVIEW.md) | **What & Why**   | Product vision, features, user stories, success metrics |
| [02_TECH_STACK.md](./02_TECH_STACK.md)             | **Technologies** | Libraries, versions, dependencies, Groq API             |
| [02.5_QUICK_START.md](./02.5_QUICK_START.md)       | **Setup Guide**  | Installation, first run, debugging                      |

### Technical Documents

| Document                                     | Purpose             | Key Content                                                   |
| -------------------------------------------- | ------------------- | ------------------------------------------------------------- |
| [04_ARCHITECTURE.MD](./04_ARCHITECTURE.MD)   | **🔗 CENTRAL HUB**  | System design, data flow, **Feature-to-Architecture mapping** |
| [03_DESIGN.md](./03_DESIGN.md)               | **UI/UX Specs**     | Wireframes, component library, color palette                  |
| [06_CORE_FEATURES.MD](./06_CORE_FEATURES.MD) | **Feature Summary** | Consolidated view of all core features                        |

> **💡 Tip:** Start with `04_ARCHITECTURE.MD` - it connects to all feature documentation through the Feature-to-Architecture Mapping section.

### Operational Documents

| Document                                   | Purpose             | Key Content                           |
| ------------------------------------------ | ------------------- | ------------------------------------- |
| [05_DEPLOYMENT.md](./05_DEPLOYMENT.md)     | **Build & Release** | ZXP signing, CI/CD, release checklist |
| [07_MONETISATION.md](./07_MONETISATION.md) | **Business Model**  | Pricing tiers, licensing, marketing   |

### Detailed Feature Documentation

| Folder                                                             | Purpose            | Content                          |
| ------------------------------------------------------------------ | ------------------ | -------------------------------- |
| [AUTO_CAPTIONS_CORE_FEATURES/](./AUTO_CAPTIONS_CORE_FEATURES/)     | **Detailed Specs** | In-depth feature implementations |
| └── [CORE_FEATURES/](./AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/) | Feature specs      | Foundation + V2 features         |
| └── [ANIMATIONS/](./AUTO_CAPTIONS_CORE_FEATURES/ANIMATIONS/)       | Animation details  | 8 animation types                |
| └── [STYLE_PRESETS/](./AUTO_CAPTIONS_CORE_FEATURES/STYLE_PRESETS/) | Preset configs     | 10 default presets               |
| └── [UI_UX_SPECS/](./AUTO_CAPTIONS_CORE_FEATURES/UI_UX_SPECS/)     | Design system      | Components, patterns             |

---

## 6. AI Agent Usage Guidelines

### Context Loading Strategy

```
1. ALWAYS read 00_DOCUMENTATION_GUIDE.md first (orientation)
2. Load 01_PRODUCT_OVERVIEW.md + 02_TECH_STACK.md (high-level context)
3. Load specific docs ONLY when working on that area (save context)
```

### Prompting Patterns

| Task         | Prompt Pattern                                                           |
| ------------ | ------------------------------------------------------------------------ |
| **Planning** | "Based on `01_PRODUCT_OVERVIEW.md`, outline tasks for Feature X."        |
| **Coding**   | "Implement X following `04_ARCHITECTURE.MD` and `06_CORE_FEATURES.MD`."  |
| **Review**   | "Verify this code against `AUTO_CAPTIONS_CORE_FEATURES/CORE_FEATURES/`." |

### Artifact Usage

- Update `task.md` after completing major sections
- Create `implementation_plan.md` before complex coding tasks
- Reference specific feature docs in `AUTO_CAPTIONS_CORE_FEATURES/`

---

## 7. Cross-Reference System

- **Links:** Use relative markdown links (e.g., `[Text](./filename.md)`)
- **Traceability:** Features in PRD are ID'd (e.g., `F-01`). Use these IDs in code comments.
- **Versioning:** Documentation Version 2.0 corresponds to Auto Captions V2

---

## 8. Maintenance Protocol

| Action         | Guideline                                                              |
| -------------- | ---------------------------------------------------------------------- |
| **Updates**    | Update docs _before_ code changes (Doc-Driven Development)             |
| **Review**     | Review docs at start of each Phase (Planning, Execution, Verification) |
| **Change Log** | Maintain `CHANGELOG.md` for documentation and code changes             |
