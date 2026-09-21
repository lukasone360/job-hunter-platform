# Install And Connect To Instinct

This guide turns the repo into a personal job-hunter agent that sends a daily digest to an Instinct inbox.

## 1. Clone Or Open The Repo

```bash
git clone https://github.com/lukasone360/job-hunter-platform.git
cd job-hunter-platform
```

If you are using Codex, open the repo as a project.

## 2. Create Your Private Config

Copy the example config:

```bash
cp config/user.example.yaml config/user.local.yaml
```

Edit `config/user.local.yaml`:

```yaml
user:
  name: "Your Name"
  timezone: "Asia/Jerusalem"

delivery:
  instinct:
    inbox_email: "your-personal-inbox@mail.instinct.com"
```

`config/user.local.yaml` is ignored by git. Put private values there, not in the committed template.

## 3. Fill In Your Search Profile

Edit `data/profile.yaml` with:

- your education and background,
- target role families,
- preferred industries,
- locations and remote preferences,
- companies or industries to avoid,
- ranking priorities.

Add resumes under `resumes/`. That folder is ignored by git.

## 4. Connect Gmail In Codex

The agent needs an email connector to send the digest to Instinct.

In Codex or ChatGPT:

1. Open the Gmail connector suggestion or go to connectors/plugins.
2. Choose **Gmail**.
3. Connect the Google account you want the agent to send from.
4. Approve the requested Gmail permissions.
5. Return to the job-hunter task.

Without Gmail connected, the automation can still produce an Instinct-ready email draft, but it cannot send it.

## 5. Validate The Setup

```bash
python3 scripts/job_tracker.py validate-all
python3 scripts/job_tracker.py export-dashboard
```

Preview the dashboard:

```bash
python3 -m http.server 8787
```

Open:

```text
http://localhost:8787/dashboard/
```

## 6. Create Or Activate The Daily Automation

In Codex, create a daily automation with the prompt in:

```text
automations/daily-job-hunt.md
```

Recommended first state: `PAUSED`.

Turn it active after:

- `config/user.local.yaml` has your Instinct inbox,
- Gmail is connected,
- `data/profile.yaml` is filled in,
- your resume facts are available.

## What Gets Sent To Instinct

The daily digest should include:

1. Top 5 opportunities.
2. New open roles.
3. New cold-outreach company targets.
4. Items awaiting approval.
5. Follow-ups due.
6. Tracker changes made.

The agent should not send your resume itself to Instinct unless `privacy.allow_resume_to_instinct` is set to `true`.

## Safety Boundary

The agent may search, score, track, draft, and send the daily digest.

It must ask before:

- submitting applications,
- sending cold outreach to companies,
- uploading resumes,
- creating accounts,
- using private job-board accounts,
- representing you externally.
