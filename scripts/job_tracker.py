#!/usr/bin/env python3
import argparse
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRACKER = ROOT / "data" / "job_tracker.csv"
COMPANY_TARGETS = ROOT / "data" / "company_targets.csv"
DASHBOARD_JSON = ROOT / "dashboard" / "jobs.json"
COMPANIES_JSON = ROOT / "dashboard" / "companies.json"

REQUIRED_COLUMNS = [
    "job_id",
    "date_found",
    "last_checked",
    "source",
    "source_url",
    "company",
    "role",
    "job_url",
    "location",
    "work_model",
    "seniority",
    "employment_type",
    "compensation_min",
    "compensation_max",
    "currency",
    "fit_score",
    "role_score",
    "company_score",
    "comp_score",
    "location_score",
    "risk_score",
    "status",
    "next_action",
    "resume_version",
    "cover_letter_status",
    "submission_deadline",
    "contact_name",
    "contact_url",
    "application_url",
    "job_description",
    "notes",
    "tags",
]

VALID_STATUSES = {
    "found",
    "scored",
    "shortlisted",
    "drafted",
    "approval_requested",
    "approved_to_apply",
    "submitted",
    "rejected_by_agent",
    "rejected_by_user",
    "interview",
    "offer",
    "closed",
}

COMPANY_COLUMNS = [
    "company_id",
    "date_found",
    "last_checked",
    "source",
    "source_url",
    "company",
    "website",
    "career_url",
    "priority_track",
    "location",
    "company_stage",
    "fit_score",
    "status",
    "next_action",
    "opening_found",
    "relevant_role_url",
    "contact_name",
    "contact_title",
    "contact_url",
    "contact_email",
    "cold_email_status",
    "outreach_status",
    "why_relevant",
    "notes",
    "tags",
]

VALID_COMPANY_STATUSES = {
    "found",
    "research",
    "contact_needed",
    "drafted",
    "approval_requested",
    "approved_to_contact",
    "contacted",
    "replied",
    "rejected_by_agent",
    "rejected_by_user",
    "closed",
}


def read_rows():
    with TRACKER.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return reader.fieldnames or [], list(reader)


def read_company_rows():
    with COMPANY_TARGETS.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return reader.fieldnames or [], list(reader)


def validate():
    fieldnames, rows = read_rows()
    missing = [col for col in REQUIRED_COLUMNS if col not in fieldnames]
    extra = [col for col in fieldnames if col not in REQUIRED_COLUMNS]
    errors = []

    if missing:
        errors.append(f"Missing columns: {', '.join(missing)}")
    if extra:
        errors.append(f"Unexpected columns: {', '.join(extra)}")

    seen_ids = set()
    for idx, row in enumerate(rows, start=2):
        job_id = row.get("job_id", "").strip()
        if not job_id:
            errors.append(f"Row {idx}: missing job_id")
        elif job_id in seen_ids:
            errors.append(f"Row {idx}: duplicate job_id {job_id}")
        seen_ids.add(job_id)

        status = row.get("status", "").strip()
        if status and status not in VALID_STATUSES:
            errors.append(f"Row {idx}: invalid status {status}")

        for score_col in [
            "fit_score",
            "role_score",
            "company_score",
            "comp_score",
            "location_score",
            "risk_score",
        ]:
            value = row.get(score_col, "").strip()
            if not value:
                continue
            try:
                score = int(value)
            except ValueError:
                errors.append(f"Row {idx}: {score_col} must be an integer")
                continue
            if score < 0 or score > 100:
                errors.append(f"Row {idx}: {score_col} must be 0-100")

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print(f"OK: {len(rows)} tracker rows validated")
    return 0


def validate_companies():
    fieldnames, rows = read_company_rows()
    missing = [col for col in COMPANY_COLUMNS if col not in fieldnames]
    extra = [col for col in fieldnames if col not in COMPANY_COLUMNS]
    errors = []

    if missing:
        errors.append(f"Missing columns: {', '.join(missing)}")
    if extra:
        errors.append(f"Unexpected columns: {', '.join(extra)}")

    seen_ids = set()
    for idx, row in enumerate(rows, start=2):
        company_id = row.get("company_id", "").strip()
        if not company_id:
            errors.append(f"Row {idx}: missing company_id")
        elif company_id in seen_ids:
            errors.append(f"Row {idx}: duplicate company_id {company_id}")
        seen_ids.add(company_id)

        status = row.get("status", "").strip()
        if status and status not in VALID_COMPANY_STATUSES:
            errors.append(f"Row {idx}: invalid status {status}")

        value = row.get("fit_score", "").strip()
        if value:
            try:
                score = int(value)
            except ValueError:
                errors.append(f"Row {idx}: fit_score must be an integer")
            else:
                if score < 0 or score > 100:
                    errors.append(f"Row {idx}: fit_score must be 0-100")

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    print(f"OK: {len(rows)} company target rows validated")
    return 0


def export_dashboard():
    _, rows = read_rows()
    _, company_rows = read_company_rows()
    DASHBOARD_JSON.write_text(json.dumps(rows, indent=2), encoding="utf-8")
    COMPANIES_JSON.write_text(json.dumps(company_rows, indent=2), encoding="utf-8")
    print(f"Exported {len(rows)} rows to {DASHBOARD_JSON}")
    print(f"Exported {len(company_rows)} rows to {COMPANIES_JSON}")
    return 0


def main():
    parser = argparse.ArgumentParser(description="Job tracker utilities")
    parser.add_argument("command", choices=["validate", "validate-companies", "validate-all", "export-dashboard"])
    args = parser.parse_args()

    if args.command == "validate":
        raise SystemExit(validate())
    if args.command == "validate-companies":
        raise SystemExit(validate_companies())
    if args.command == "validate-all":
        job_status = validate()
        company_status = validate_companies()
        raise SystemExit(1 if job_status or company_status else 0)
    if args.command == "export-dashboard":
        raise SystemExit(export_dashboard())


if __name__ == "__main__":
    main()
