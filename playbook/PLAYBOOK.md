# Landscaping Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/landscaping-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=landscaping-launch-pack)

Built for local landscaping and lawn-care crews to protect route density, separate recurring mowing from high-ticket patio builds, follow up spring quotes cleanly, and convert seasonal cleanups into recurring routes.

## The 4-Lane Playbook Map

### Customer Lane

- **Homeowner sends a maintenance or hardscape estimate request**
  - Why: Splits mowing routes from custom yard builds and checks neighborhood fit upfront.
  - Uses: Lawn care and landscaping estimate request, Route and seasonal cleanup check
- **Homeowner books an on-site yard walkthrough**
  - Why: Books qualified patio and drainage walks cleanly during spring rush.
  - Uses: On-site yard and hardscape walkthrough

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Landscaping Jobs
- **Two friendly estimate follow-ups run automatically**
  - Why: Closes spring and summer quotes and stops immediately when the homeowner replies.
  - Uses: Landscaping estimate follow-up

### Owner & Team Lane

- **Deliver written yard estimate and move job to Quoted**
  - Why: Starts automatic quote check-ins while crews are out in the field.
  - Uses: Moving a job to Quoted starts yard estimate follow-up
- **Capture after-photos, request review, and invite next-season care**
  - Why: Builds visual neighborhood proof and recurring route revenue.
  - Uses: Moving a job to Done starts seasonal retention checklist, After-photos, review, and seasonal route conversion
- **Post before-and-after yard photos and seasonal tips weekly**
  - Why: Turns finished local yards into neighborhood inquiries.
  - Uses: Weekly posting times

## Forms

### Lawn care and landscaping estimate request

Splits recurring lawn routes from hardscape builds and verifies neighborhood fit.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| Neighborhood or ZIP code | `address_or_town` | text | Yes |
| What service are you looking for? | `service_track` | select | Yes |
| Approximate property size | `property_size` | select | Yes |
| What would you love to improve in your yard? | `message` | textarea | Yes |

### Route and seasonal cleanup check

Short form for homeowners checking recurring route or seasonal cleanup openings.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Neighborhood or ZIP code | `address_or_town` | text | Yes |
| Main interest | `cleanup_need` | select | No |

## Booking Types

- **On-site yard and hardscape walkthrough** (30 min) — We walk your yard, discuss drainage, plantings, or patio options, and follow up with a clear written estimate.

## Pipelines & Stages

### Landscaping Jobs

| Order | Stage | Probability |
|---|---|---|
| 1 | New | 10% |
| 2 | Walked or Scoped | 30% |
| 3 | Quoted | 50% |
| 4 | Scheduled | 85% |
| 5 | Done | 100% |

## Automated Follow-Up Emails

### Landscaping estimate follow-up

Two polite check-ins after sending a yard quote: Day 2 and Day 6, stopping on reply.

#### Email 1 — Day 2
**Subject:** Checking in on your yard estimate — {{businessName}}

```text
Hi {{firstName|there}},

Just checking in to make sure the landscaping estimate we sent arrived clearly. Happy to adjust plant choices, phases, or timing to fit what you have in mind.

Reply here or call {{businessPhone}} anytime.

{{businessName}}
```

#### Email 2 — Day 6
**Subject:** Still thinking through your yard project?

```text
Hi {{firstName|there}},

One quick final check-in on the quote from {{businessName}} as our crew calendar fills up for the season. If you already got taken care of, no worries — otherwise reply here or call {{businessPhone}}.

{{businessName}}
{{businessPhone}}
```

## Stage Automations

- **Moving a job to Quoted starts yard estimate follow-up:** At stage **Quoted**, start **Landscaping estimate follow-up**.
- **Moving a job to Done starts seasonal retention checklist:** At stage **Done**, start **After-photos, review, and seasonal route conversion**.

## Team Checklists

### After-photos, review, and seasonal route conversion

| Day | Task | Details |
|---|---|---|
| Day 1 | Snap clean after-photos with permission and send Google review link | Real local yard photos drive neighborhood inquiries all season. |
| Day 10 | Check in on plantings or mulch and offer a recurring maintenance spot | Happy cleanup clients are the easiest route additions. |
| Day 150 | Next-season cleanup invite 5 months after completion | Turns spring mulch clients into fall leaf cleanups and vice versa. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Tuesday | 08:00 | facebook, instagram |
| Thursday | 11:30 | facebook, linkedin |
| Saturday | 09:00 | facebook, instagram |

## Setup Details Needed Before Launch

- **What is your landscaping company called?** — Shown as the sender on your follow-up emails.
- **Best phone number for estimate calls and scheduling** — Printed in your emails so customers can call instead of replying.
- **Office or mailing address** — Emails to customers must show a postal address.
- **Primary city or route hub**
- **Standard office and estimate hours** — For example: Mon to Fri, 7 to 5.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **Landscaping Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=landscaping-launch-pack).
