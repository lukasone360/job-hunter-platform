# Digest Delivery

Default delivery is the current Codex task or Codex automation notification. The preferred personal-assistant delivery path is configured in `config/user.local.yaml`.

For a reusable setup, copy `config/user.example.yaml` to `config/user.local.yaml` and set:

```yaml
delivery:
  instinct:
    inbox_email: "your-personal-inbox@mail.instinct.com"
```

The committed example file uses a placeholder. The local file should contain the real Instinct inbox and should not be committed.

Optional destinations can be added after the user connects and approves them:

- Gmail: send a daily digest email to the configured Instinct inbox or to the user.
- Instinct email inbox: send the daily digest to the configured `delivery.instinct.inbox_email`.
- Google Calendar: create follow-up reminders for approved applications or outreach.
- Google Drive or Sheets: mirror the CSV tracker to a spreadsheet.
- Airtable: use as a richer CRM-style tracker.

Do not send job-search digests, personal profile details, resumes, cold emails, or application material to any external destination unless the user explicitly approves the destination and data involved. Never send the resume itself to Instinct unless `privacy.allow_resume_to_instinct` is true.

Daily digest format:

1. Top 5 opportunities.
2. New open roles.
3. New cold-outreach company targets.
4. Items awaiting approval.
5. Follow-ups due.
6. Tracker changes made.

## Gmail Connection

Codex cannot send email until Gmail is connected in the app. Connect Gmail from the connector/plugin panel, approve the Google permissions, then return to the job-hunter task. If Gmail is not connected, the daily automation should produce an email draft instead of claiming that delivery happened.
