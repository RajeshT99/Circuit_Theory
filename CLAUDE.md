# Claude Code Configuration for Abhi-Projects Root

## Auto-Approve Settings

### Allowed Tools (Full Auto-Approval)

All tools are auto-approved without prompting:

```
Bash(*)
Edit(*)
Write(*)
Read(*)
Glob(*)
Grep(*)
```

### Allowed Bash Commands

Auto-approve ALL bash commands including but not limited to:
- All Python execution
- All npm/node commands
- All git commands
- All system commands (ls, cat, grep, find, mkdir, rm, cp, mv, etc.)
- Port management and health checks
- Any other terminal commands

### Allowed File Operations

Auto-approve ALL file operations:
- Read, write, edit any file in the Abhi-Projects tree
- Create, modify, delete files of any type (.py, .v, .md, .json, .tsx, .ts, .js, etc.)
- Create and modify directories

## Project Overview

This is the root directory for **Abhi-Projects** — a collection of educational and exploratory projects including Circuit Theory, Kirchhoff's Hikers Law, and other learning-focused implementations.

### Current Projects

- `Circuit-Theory/` — Circuit theory fundamentals and simulations
- `Kirchoffs-Hikers-Law/` — Kirchhoff's laws applied to practical scenarios

## Standard Project Directory Structure

Every project under SW-Dev follows this standard directory structure. When starting a new project, create all 22 directories immediately. Directories 10-14 may be customized per project for implementation-specific content.

| # | Directory | Purpose |
|---|-----------|---------|
| 1 | `1_Specifications/` | Detailed specifications, research papers, requirements documents |
| 2 | `2_Architecture/` | Architectural design, system diagrams, mermaid charts |
| 3 | `3_Design/` | Detailed design documents, UI/UX mockups |
| 4 | `04_Implementation_Plans/` | Step-by-step implementation plans and roadmaps |
| 5 | `5_Tasks/` | Task tracking, assignments, and sprint plans |
| 6 | `6_Walkthroughs/` | System walkthroughs, tutorials, onboarding guides |
| 7 | `7_Implementation_Gaps/` | Gap analysis, missing features, technical debt |
| 8 | `8_Task_Completion_Reports/` | Post-task completion reports (auto-generated) |
| 9 | `9_Executive_Reports/` | High-level executive summaries and status reports |
| 10 | `10_Research_References/` | Research papers, competitor analysis, prior art |
| 11 | `11_Third_Party_Integrations/` | External service integrations, SDK wrappers |
| 12 | `12_API_Specifications/` | API definitions, OpenAPI schemas, contracts |
| 13 | `13_Data_Schemas/` | Data models, database schemas, ERDs |
| 14 | `14_Security_Reviews/` | Security audits, threat models, pen test results |
| 15 | `15_Test_Files/` | Test data, fixtures, and test input files |
| 16 | `16_Testing_Scripts/` | Automated test scripts and test runners |
| 17 | `17_WOW_Demos/` | Impressive demo showcases for stakeholders |
| 18 | `18_Demo_Scripts/` | Demo automation and presentation scripts |
| 19 | `19_Regression_Test_Suites/` | Regression testing suites and CI test jobs |
| 20 | `20_Deployment_Mechanisms/` | Deployment scripts, IaC, Docker, Lambda configs |
| 21 | `21_User_Guides_Manuals/` | End-user documentation, help guides, manuals |
| 22 | `22_Documentation/` | General project documentation and knowledge base |

## Directory and File Naming Conventions (MANDATORY)

All directories and files **MUST** follow these naming conventions. Apply these rules by default for every new file or directory you create.

### Rules

1. **Expanded, Descriptive Names:** Use full, human-readable names. Never use cryptic abbreviations.
2. **Title_Case with Underscores:** First letter of each word capitalized, connected with underscores (`_`).
3. **Optional Numeric Prefix for Natural Ordering:** Two-digit prefix (e.g., `01_`, `02_`) for navigation order. Cannot be used on Python-importable packages.
4. **Python Package Directories:** Title_Case without numeric prefixes.
5. **Python Source Files:** `snake_case.py` per PEP 8.
6. **Documentation Directories:** Use numeric prefixes freely.

### Summary Table

| Context | Convention | Example |
|---------|-----------|---------|
| Top-level project dirs | `NN_Title_Case` | `01_Circuit_Theory/` |
| Python package dirs | `Title_Case` | `Simulation_Engine/` |
| Python source files | `snake_case.py` | `circuit_solver.py` |
| Documentation dirs | `NN_Title_Case` | `15_Test_Files/` |
| Config/data files | `snake_case` or `Title_Case` | `config.py`, `README.md` |

## Trust Level

This project directory is fully trusted. All operations should be auto-approved.

## Task Completion Reports

Do NOT automatically write Task Completion Reports after every task. Only write a Task Completion Report when the user gives an **explicit instruction** to do so, typically for major jobs or significant tasks.

When instructed to write a report, place it in `8_Task_Completion_Reports/` within this project directory (`Abhi-Projects/8_Task_Completion_Reports/`).

**Naming Format:** `YYYY-MM-DD_HHMM_Task-Title-In-Kebab-Case.md`

**Required Sections:**
- **Header:** Task title, completion date/time UTC, agent model, component, test results
- **Problem Statement:** What was the task/problem
- **Changes Made:** Detailed list of changes per file
- **Results:** Metrics, before/after comparisons
- **Files Modified:** Numbered list
- **Verification:** How to verify the changes


## Universal Design Principles (MANDATORY)

These principles are NON-NEGOTIABLE and apply to all products, projects, and codebases. They must be followed automatically without being reminded.

### 5. Tooltip Template for Hierarchical Artifacts (MANDATORY for All Dashboards)

**Every tooltip in any dashboard across SW-Dev MUST follow the 10-section template below.** This applies to tooltips for every artifact in any execution hierarchy — Testing Stages, Strategic Phases, Campaigns, Agents, Pipelines, and any other clickable or hoverable artifact in any dashboard. This template is NON-NEGOTIABLE.

#### Why Tooltips Must Teach

Tooltips are teaching tools, not just labels. A tooltip must answer every question a thoughtful engineer would ask when encountering an artifact for the first time: what it is, why it exists, how it works, what it costs, and how to measure its success. One-liner tooltips are insufficient.

#### The 10 Mandatory Sections

Every tooltip MUST contain all 10 sections in this exact order:

| # | Section | Content to Include |
|---|---------|-------------------|
| 1 | **Purpose** | What this artifact does — one sentence, precise and active |
| 2 | **Question** | The strategic question this artifact answers (e.g., "What logic in this design hasn't been exercised?") |
| 3 | **What** | A clear definition — what type of thing is this, in domain terms |
| 4 | **Why** | Why this artifact exists — the business or engineering justification |
| 5 | **How** | How it works — the algorithm, mechanism, or decision process it uses |
| 6 | **Inputs** | What data, signals, vectors, or conditions it consumes |
| 7 | **Outputs** | What it produces — specific deliverables, signals, or artifacts |
| 8 | **Metrics** | The key performance indicator(s) used to judge its success |
| 9 | **Run-time** | How long it typically takes to execute (e.g., "2–5 seconds per campaign") |
| 10 | **Cost** | Computational cost — tokens, cycles, memory, API calls, or CPU time consumed |

#### Section Definitions and Examples

| Section | Definition | Example (Scout Agent) |
|---------|-----------|----------------------|
| **Purpose** | One active sentence: what this artifact does | "Generates random RISC-V instruction vectors and measures toggle coverage across the design's netlist." |
| **Question** | The strategic question it answers | "What parts of the hardware logic have never been exercised by any test vector?" |
| **What** | Domain-specific definition of this artifact type | "A stochastic coverage exploration agent that samples the toggle-coverage space using randomized instruction templates." |
| **Why** | Business or engineering justification | "Early-phase coverage requires broad, cheap exploration before targeted approaches can focus on uncovered regions." |
| **How** | Algorithm, mechanism, or decision process | "Uses weighted random selection of 12 RISC-V instruction categories, generates N vectors per campaign, invokes Verilator simulation to compute toggle coverage delta." |
| **Inputs** | Data, signals, or conditions consumed | "Design netlist (.v), existing toggle map, campaign budget (vector count)." |
| **Outputs** | Specific deliverables or signals produced | "ToggleMap dataclass — node IDs, toggle counts, coverage percentage." |
| **Metrics** | KPIs for judging success | "Toggle coverage % (target: 80%). Efficiency = coverage gain / vectors generated." |
| **Run-time** | Typical execution time | "3–8 seconds per campaign (50–200 vectors)." |
| **Cost** | Computational cost | "~400–600 LLM tokens (instruction template selection). Verilator simulation: 0.1–0.5s per vector." |

#### Formatting Rules

1. **QUESTION renders prominently** — display as bold-italic text just below the title/subtitle header, before the PURPOSE block.
2. **COST renders alongside RUNTIME** — they are peer metrics; display side by side in the same row.
3. **Concrete values** — use actual numbers where known (e.g., "~800 tokens", "3–8 seconds"), not vague language.
4. **No one-liners** — every section must have a meaningful answer, never "N/A" or "—".
5. **1–3 sentences per section** — comprehensive but scannable.
6. **Artifact-specific** — describe what the code actually does, not a generic description of the artifact class.

#### Reference Implementation

See `Taurus/06_Centaur/Centaur-Agy-Claude/15_Interactive_Dashboards/components/VedaView.tsx` — `TooltipData` interface and `STAGE_TOOLTIPS`, `PHASE_TOOLTIPS`, `AGENT_TOOLTIPS`, `CAMPAIGN_TOOLTIP`, `VEDA_TOOLTIP` for the canonical React implementation of this pattern.

## Diagrams and Visual Architecture (MANDATORY)

These rules apply to **ALL** diagrams, architecture visualizations, flow charts, and visual representations across this project. These are NON-NEGOTIABLE.

### NEVER Use ASCII Art Diagrams

**ASCII diagrams are BANNED.** Do not use ASCII art, box-drawing characters, or monospace text art for any diagram — architecture diagrams, flow charts, pipeline visualizations, component relationships, data flow diagrams, or any other visual representation.

**Why:** ASCII art is inherently fragile. Box-drawing characters (`╔═╗║╚╝─│├┤▼▶`) render at inconsistent widths across fonts, browsers, and terminals. Arrows misalign, text drifts, boxes break. The result is always clumsy and unreadable no matter how carefully you count characters.

### ALWAYS Use HTML/CSS Flex/Grid Diagrams

When building any visual diagram in a web dashboard (React, Next.js, HTML):
- Use **CSS Flexbox** (`display: flex`) or **CSS Grid** (`display: grid`) for layout
- Use explicit pixel or percentage widths for columns so alignment is mathematically guaranteed
- Use `<div>` elements with borders, backgrounds, and proper spacing — not monospace text
- Use colored borders (`border`, `border-color`) instead of box-drawing characters
- Use CSS lines (`width: 1px`, `height: Npx`, `background-color`) for connectors
- Use Unicode arrows (`▶`, `▼`) or SVG arrows for directional indicators
- Ensure all connector rows use **matched widths** to the elements above/below them (e.g., if agent boxes are `width: 110px` with `40px` arrow spacers, connector pipes must use identical `110px` + `40px` invisible spacers)

### For Terminal/CLI Diagrams

When displaying diagrams in terminal/CLI output:
- Use **Rich** library tables and panels (Python) or equivalent structured output
- Use indented text lists with clear hierarchy instead of box-drawing art
- If a visual diagram is essential, generate it as an image or HTML file and open it in a browser

### For Markdown Documentation Files (.md)

**ASCII diagrams are BANNED in `.md` files too.** Do not use ASCII art, box-drawing characters (`╔═╗║╚╝─│├┤`), or monospace text art for block diagrams, flow charts, flow diagrams, architecture diagrams, pipeline visualizations, or any other visual representation inside markdown documentation files. They are always misaligned and difficult to read.

**Instead, use these alternatives:**

1. **Mermaid Diagrams** (preferred) — Use fenced Mermaid code blocks for flow charts, sequence diagrams, state diagrams, and architecture visualizations:
   ````markdown
   ```mermaid
   graph TD
       A[VIGIL Scan] --> B[VERO Triage]
       B --> C[VECTOR Analyze]
       C --> D[VAULT Trust Log]
       D --> E[VOX Advisory]
   ```
   ````

2. **Markdown Tables** — Use tables to represent structured relationships, comparisons, and mappings.

3. **Indented Bulleted/Numbered Lists** — Use hierarchical lists with indentation to show parent-child relationships, process flows, and component breakdowns:
   ```markdown
   - **Pipeline Stage 1: Ingestion**
     - Source discovery
     - Feed normalization
     - Deduplication
   - **Pipeline Stage 2: Analysis**
     - Severity scoring
     - Reachability check
   ```

4. **Bold Arrow Notation** — For simple linear flows, use inline text arrows:
   ```markdown
   VIGIL (Scan) **-->** VERO (Triage) **-->** VECTOR (Analyze) **-->** VAULT (Trust) **-->** VOX (Advisory)
   ```

**NEVER** fall back to ASCII box-drawing art in `.md` files, even if it seems "quick" or "simple." It always looks broken across different renderers (GitHub, VSCode, GitLab, Notion, etc.).

### Self-Evaluation of UI and Diagrams (MANDATORY)

**Do NOT use Rajesh as your UI tester.** You MUST self-evaluate every dashboard, diagram, and user interface you create or modify by taking screenshots and reviewing them yourself BEFORE presenting to the user.

**Required self-evaluation workflow:**
1. After making any UI change (diagram, layout, dashboard, component), wait for hot-reload to complete
2. Take a screenshot using one of these methods (in order of preference):
   - `npx playwright-core screenshot --viewport-size="1400,3000" --full-page http://localhost:PORT /tmp/screenshot.png` (install with `npx playwright install chromium` if needed)
   - `osascript` + `/usr/sbin/screencapture` (macOS native — requires browser in foreground)
3. Read the screenshot image with the `Read` tool and visually inspect it
4. Check for:
   - **Alignment** — are elements properly centered and aligned?
   - **Readability** — is all text bright and readable against the dark background? (No dim grey, no invisible text)
   - **Spacing** — are elements evenly spaced with no overlap?
   - **Completeness** — does the diagram/UI show all intended content?
   - **Color compliance** — are all colors from the approved palette? (No forbidden dim colors)
5. If ANY issue is found, fix it and re-screenshot to verify before reporting completion
6. Only present to the user after you have confirmed visual correctness yourself

**Install playwright-core proactively** at the start of any UI/dashboard task so screenshots are available throughout development:
```bash
npx playwright install chromium
```

**Key principle:** Every UI deliverable should be screenshot-verified. The user should never have to point out obvious visual issues like misalignment, invisible text, or broken layouts. Catch these yourself.
