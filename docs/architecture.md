# Architecture

```mermaid
flowchart LR
  Profile["Profile and constraints"] --> Search["Source search"]
  Search --> Normalize["Normalize roles"]
  Normalize --> Tracker["CSV tracker memory"]
  Tracker --> Score["Fit scoring"]
  Score --> Digest["Daily digest"]
  Score --> Drafts["Application drafts"]
  Drafts --> Approval["Human approval gate"]
  Approval --> Submit["Approved submission only"]
  Tracker --> Dashboard["Local dashboard"]
  Submit --> Log["Submission log"]
  Log --> Tracker
```

## Components

- Skill: teaches Codex the job-hunter workflow.
- Data: durable CSV/YAML memory that can be versioned or moved to Sheets/Airtable later.
- Scripts: deterministic validation and dashboard export.
- Dashboard: lightweight visibility layer for reviewing the pipeline.
- Automation: recurring trigger that runs the search cycle and produces an approval queue.
