# AnshumanHQ Journal — Student Traffic & AdSense Growth Execution Plan

> **Goal:** Attract consistent organic traffic from college/engineering students (B.Tech, CS/IT, self-taught developers) through high-intent, search-friendly, AdSense-safe technical tutorials, exam/concept notes, and real build logs.

---

## 1. Content Pillars & Category Mapping

Every post must map strictly to the existing Astro content schema (`src/content/writing/`):

- **Allowed `category` values:** `Engineering` | `AI & ML` | `Research` | `Projects` | `Learning`
- **Allowed `type` values:** `Article` | `Research Note` | `Build Log` | `Learning` | `Explainer`

### Pillar Strategy
1. **Practical Engineering & Debugging (`Engineering`)** — Solves exact errors, setup issues, and deployment problems students face during labs, hackathons, and projects.
2. **Hands-On AI & RAG (`AI & ML`)** — Beginner-to-intermediate guides on embeddings, vector search, LLM APIs, and resume-worthy AI mini-projects.
3. **Intuitive Physics & Math Notes (`Research`)** — Visual, step-by-step derivations and solved numerical patterns for semester exams (Linear Algebra, Calculus, Quantum, Optics/Lasers).
4. **Honest Build Logs (`Projects`)** — Real architecture decisions, what broke, and how it was fixed.
5. **Student Survival & Low-Resource Workflows (`Learning`)** — Coding on budget hardware/mobile/free cloud tiers, Git workflows, and exam + project balance.

---

## 2. 12-Post Execution Queue (Prioritized by Student Search Intent)

### Phase 1: Quick Wins — High Search Volume & Practical Coding (Weeks 1–2)

| # | Slug / Filename | Title | Category | Type | Target Keywords | Status |
|---|---|---|---|---|---|---|
| 1 | `git-survival-guide-for-students.mdx` | Git & GitHub Survival Guide: Fixing Merge Conflicts, Detached HEAD, and `.env` Leaks | `Engineering` | `Explainer` | git merge conflict fix, remove env from git history | `[ ] Todo` |
| 2 | `fastapi-vs-flask-student-projects.mdx` | FastAPI vs Flask in 2026: Which Backend Should You Pick for Your College Project? | `Engineering` | `Article` | fastapi vs flask for beginners, python backend project | `[ ] Todo` |
| 3 | `build-pdf-qa-rag-python.mdx` | Build a Local "Chat With Your Notes" RAG App in Python Using Embeddings | `AI & ML` | `Build Log` | python rag tutorial, chat with pdf embeddings | `[ ] Todo` |
| 4 | `c-pointers-memory-visual-guide.mdx` | C Pointers and Memory Layout Explained Visually (With Dry-Run Examples) | `Engineering` | `Explainer` | c pointers explained visually, pointer arithmetic examples | `[ ] Todo` |

### Phase 2: Exam & Core Concept Clarity (Weeks 3–4)

| # | Slug / Filename | Title | Category | Type | Target Keywords | Status |
|---|---|---|---|---|---|---|
| 5 | `eigenvalues-eigenvectors-intuition.mdx` | Eigenvalues and Eigenvectors: Geometric Intuition and Step-by-Step Numericals | `Research` | `Research Note` | eigenvalues eigenvectors intuition, engineering math matrices | `[ ] Todo` |
| 6 | `optical-fibres-lasers-physics-notes.mdx` | Optical Fibres and Lasers: Core Principles, Acceptance Angle, and Exam Derivations | `Research` | `Research Note` | numerical aperture optical fiber derivation, laser working | `[ ] Todo` |
| 7 | `free-deployment-stack-for-students.mdx` | The Zero-Rupee Student Deployment Stack: Hosting Full-Stack Apps for Free | `Projects` | `Article` | free backend hosting for students, deploy python app free | `[ ] Todo` |
| 8 | `recursion-backtracking-dry-run.mdx` | How to Actually Trace Recursion and Backtracking Without Getting Lost | `Engineering` | `Explainer` | how to trace recursion tree, backtracking intuition | `[ ] Todo` |

### Phase 3: High-Retention Deep Dives & Authority Posts (Weeks 5–6)

| # | Slug / Filename | Title | Category | Type | Target Keywords | Status |
|---|---|---|---|---|---|---|
| 9 | `structured-json-outputs-llm-apis.mdx` | Getting Reliable JSON Outputs from LLM APIs Without Breaking Your App | `AI & ML` | `Article` | llm structured json output python, gemini api json schema | `[ ] Todo` |
| 10 | `vector-calculus-divergence-curl.mdx` | Gradient, Divergence, and Curl: Physical Meaning Before the Formulas | `Research` | `Research Note` | physical meaning of divergence and curl, vector calculus | `[ ] Todo` |
| 11 | `sqlite-in-production-when-it-works.mdx` | Why SQLite Is Enough for 90% of Student and Indie Projects (And When It Isn't) | `Engineering` | `Article` | sqlite in production, sqlite vs postgres small apps | `[ ] Todo` |
| 12 | `coding-on-low-end-setup-workflow.mdx` | Building and Deploying Full-Stack Apps on a Low-Resource Setup | `Learning` | `Learning` | coding on low end pc, lightweight dev environment | `[ ] Todo` |

---

## 3. Standard MDX Post Template

Save every new article inside `src/content/writing/<slug>.mdx` using this exact frontmatter structure:

```mdx
---
title: "Your Clear, Search-Friendly Title Here"
description: "140-160 character summary explaining the exact problem solved or concept covered."
pubDate: "2026-12-10"
category: "Engineering"
type: "Explainer"
readingTime: "8 min read"
tags:
  - python
  - backend
  - tutorial
coverImage: "/images/posts/your-cover-image.jpg"
coverImageAlt: "Descriptive alt text for accessibility and image SEO"
featured: false
draft: false
---

# Your Clear, Search-Friendly Title Here

Hook paragraph: State the exact problem students face in 2-3 crisp sentences.

## 1. The Core Problem / Concept
Explain *why* this happens before jumping into code or formulas.

## 2. Step-by-Step Implementation / Derivation
Include runnable code blocks, Mermaid diagrams (` ```mermaid `), or KaTeX math (`$$ ... $$`).

## 3. Common Mistakes & How to Fix Them
List 2-3 real errors students hit and their exact fixes.

## 4. Key Takeaways
- Bullet 1
- Bullet 2
- Bullet 3