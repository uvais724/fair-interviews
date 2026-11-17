---
title: "How to Run a Structured Interview: A Step-by-Step Guide"
seoTitle: "How to Run a Structured Interview: Step-by-Step Guide"
description: "Learn how to run a structured interview in eight steps: define the role, write questions, set time budgets, build a scoring rubric, and record ratings."
slug: how-to-run-a-structured-interview
date: 2026-11-13
primaryKeyword: how to run a structured interview
secondaryKeywords: [structured interview questions, interview scoring rubric, interview rating scale, interview time budget]
---

# How to Run a Structured Interview: A Step-by-Step Guide

A structured interview asks every candidate the same questions and scores the answers on the same scale. It sounds like extra work, and the first time it is. But the preparation is reusable, and it fixes the usual problems of improvised interviews: inconsistent questions, running out of time, and decisions based on a vague feeling.

This guide walks through the process in eight steps, with a sample time budget and a sample scoring rubric you can copy. If you want the background first, read [Structured vs Unstructured Interviews](/blog/structured-vs-unstructured-interviews).

## Step 1: Define what the role needs

Start with the job, not the questions. List **three to six things** a person needs to be good at to succeed. Google's guide suggests thinking in terms of role-related knowledge, problem solving and leadership, with leadership expectations varying by level.

For a backend developer, that list might be:

- Java and core language knowledge
- Data structures and collections
- Spring Boot and API design
- SQL and data modeling
- Debugging and problem solving
- Communication

Every question you write in the next step should map to one of these. If a question does not, drop it.

## Step 2: Write the questions

For each item on your list, write one or two questions. Plan the follow-up probes now, so you are not inventing them under pressure. Mix two styles:

- **Behavioral:** "Tell me about a time you tracked down a hard bug in production."
- **Situational or technical:** "Explain how a HashMap handles collisions" or "How would you design a rate limiter?"

Keep the set small enough to fit your time. Five or six well-chosen core questions beat fifteen rushed ones.

## Step 3: Give each question a time budget

This is the step most interviewers skip, and it is the reason interviews overrun and the last questions never get asked. Add up your budget before the interview, and leave time for the candidate's own questions.

Here is a sample for a 60-minute technical interview:

| Block | Minutes |
|---|---|
| Introduction and role overview | 5 |
| Q1: Core Java | 10 |
| Q2: Collections | 8 |
| Q3: Spring Boot | 10 |
| Q4: SQL | 10 |
| Q5: Design or problem solving | 10 |
| Candidate's questions | 5 |
| Wrap-up | 2 |
| **Total** | **60** |

If a question is going well, you can spend extra time on it, but you will know exactly what that costs the questions after it.

## Step 4: Build a scoring rubric

A rubric describes what different quality answers look like, so that two interviewers give the same answer the same score. Google's guide recommends documenting what poor, borderline, solid and outstanding answers look like, with examples.

A simple five-point scale works for most teams:

| Score | Meaning |
|---|---|
| 1 | Does not meet the bar: cannot answer, or the answer is incorrect |
| 2 | Partly meets: some understanding, significant gaps |
| 3 | Meets the bar: correct and adequate for the role |
| 4 | Exceeds: strong, with good examples or depth |
| 5 | Outstanding: expert-level, covers edge cases unprompted |

Then write specific anchors for each question. Example for "How does a HashMap work internally?":

| Score | What the answer looks like |
|---|---|
| 1 | Cannot describe how keys are stored or looked up |
| 3 | Explains hashing and buckets, and mentions `equals()` and `hashCode()` |
| 5 | Also explains collision handling, resizing, how large buckets are converted to trees in recent Java versions, and why mutable keys cause problems |

You do not need anchors for every score on every question, but you should have at least the 1, 3 and 5 descriptions written down before you start.

## Step 5: Ask the same questions the same way

Start every interview the same way and work through the questions in the same order. Use your planned follow-ups to dig deeper, and note when you do, because a candidate who needed three hints did not give the same answer as one who needed none.

Keep your tone natural. Structure applies to what you ask and how you score, not to how friendly you are.

## Step 6: Take notes and rate during the interview

Write short, factual notes against each question as the candidate answers, and **give the rating immediately** after the answer, not at the end of the day. Memory fades quickly and drifts toward the last thing you heard or the overall impression.

Good notes record what was said, not what you concluded: "Explained dependency injection with an example from a payments service; unsure how transaction propagation works" is more useful than "decent on Spring".

If you are interviewing over a video call, keep your notes on a second device or screen so you are not switching away from the candidate's face to type. (This is the reason Fair Interviews has a phone view for capturing ratings and notes during a call.)

## Step 7: Score independently, then discuss

If there is more than one interviewer, have each person submit their ratings **before** any discussion. Once someone shares an opinion, the others tend to anchor on it. After the ratings are in, compare them, talk through the gaps and agree the overall recommendation.

## Step 8: Record the decision and keep the record

Finish with an overall rating and a clear recommendation such as **select**, **hold** or **reject**, plus a short summary of the evidence behind it. Then store everything in one place: questions, ratings, notes and verdict. Someone will ask for it later, and "I'll have to find my notes" is not a good answer. For what to write, see [How to Write Interview Feedback](/blog/how-to-write-interview-feedback).

## A one-page checklist

- [ ] Role needs listed (three to six items)
- [ ] Questions written, each mapped to a need
- [ ] Follow-up probes planned
- [ ] Time budget adds up to the interview length
- [ ] Rubric with at least the 1, 3 and 5 anchors
- [ ] Notes and ratings recorded during the interview
- [ ] Panel ratings submitted independently
- [ ] Overall recommendation and evidence recorded in one place

> **Fair Interviews does this workflow for you.** Build reusable question kits with a time budget per question, run the interview with a timer, rate answers and add notes as you go, then export the report to Excel. It is open source: [try it at fairinterviews.org](https://fairinterviews.org) or [view the code on GitHub](https://github.com/uvais724/fair-interviews).

## FAQ

### How many questions should a structured interview have?

Enough to cover the role's key needs within the time, with room for follow-ups. For a 60-minute technical interview, five or six core questions is a sensible range.

### How do I make a scoring rubric for interview questions?

Write a score scale (for example, 1 to 5) and then describe, for each question, what a weak, average and strong answer contains. Write the anchors before the interview, not after hearing the answers.

### Should every interviewer use the same questions?

Within one round for one role, yes: that is what makes scores comparable. If different interviewers cover different rounds, each round can have its own question set, as long as every candidate for the role gets the same set in each round.

### What if a candidate gives an unexpected but good answer?

Score it against the rubric by what it demonstrates, and note why it was unusual. A rubric guides judgment; it does not replace it.
