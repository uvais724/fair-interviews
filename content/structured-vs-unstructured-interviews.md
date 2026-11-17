---
title: "Structured vs Unstructured Interviews: What's the Difference?"
seoTitle: "Structured vs Unstructured Interviews: Key Differences"
description: "Structured interviews use the same questions and scoring for every candidate. See how they compare with unstructured interviews, and when to use each."
slug: structured-vs-unstructured-interviews
date: 2026-11-13
primaryKeyword: structured vs unstructured interviews
secondaryKeywords: [structured interview, unstructured interview, semi-structured interview, interview scoring]
---

# Structured vs Unstructured Interviews: What's the Difference?

A **structured interview** asks every candidate for a role the same questions and scores the answers on the same scale. An **unstructured interview** is a free-flowing conversation: the questions change from candidate to candidate, and the verdict rests on the interviewer's overall impression.

Both are common. Only one of them gives you a fair way to compare two people. This guide covers how the two formats differ, what the research says about each, where a semi-structured approach fits, and the mistakes that quietly undo a structured process.

## What is a structured interview?

Google's hiring guide describes structured interviewing as assessing every candidate for a role the same way: the same questions, an identical grading scale, and a decision based on qualifications defined in advance.

In practice a structured interview has three ingredients:

1. **The same questions for every candidate**, with follow-up probes planned ahead.
2. **A scoring rubric** that says what a weak, average and strong answer looks like.
3. **A rating recorded for each question**, with the final decision made from those ratings rather than from a general feeling.

For example, a backend developer interview might use six fixed questions (Java fundamentals, collections, Spring Boot, SQL, a design problem and a debugging scenario). Each gets a time budget of 8 to 10 minutes and a 1 to 5 score against written descriptions of what each score means.

## What is an unstructured interview?

An unstructured interview has no fixed script. The interviewer reads the resume, asks whatever looks interesting, follows tangents and decides afterwards how the conversation "felt".

That flexibility has real value. It is conversational, it lets a candidate talk about what they know best, and it can surface things a script would miss. The cost is comparability. Two candidates get different questions, different depth and different amounts of time, so choosing between them is guesswork. The interviewer's first impression also has far more room to steer the whole conversation.

Many unstructured interviews are not a deliberate choice. They happen because the interviewer had no time to prepare, so the questions are improvised on the spot.

## Structured vs unstructured interviews: side by side

| | Structured | Unstructured |
|---|---|---|
| Questions | Same for every candidate | Vary by candidate and by conversation |
| Order | Planned | Improvised |
| Scoring | Rubric and rating per question | Overall impression |
| Notes | Recorded against each question | Often written from memory afterwards |
| Comparing candidates | Direct, like for like | Difficult |
| Preparation | More upfront, then reusable | Little upfront, repeated effort each time |
| Room for bias | Reduced, not removed | Larger |
| Best for | Hiring decisions | Exploring, networking, rapport |

## What the research says

Researchers usually measure interview quality with a **validity coefficient**: the correlation between interview scores and later job performance. A value of 0 means the interview tells you nothing. A value of 1 would mean perfect prediction, which no selection method achieves.

| Study | Structured interview | Unstructured interview |
|---|---|---|
| Schmidt & Hunter (1998) | .51 | .38 |
| Sackett et al. (2022) | .42 | .19 |

Sackett and colleagues re-examined how earlier meta-analyses had corrected their numbers, and their update lowered many estimates. Both interview figures fell, but unstructured interviews fell much further, from .38 to .19. In the updated analysis the structured interview ranked first among the selection methods the study compared.

Two cautions. These are averages across many studies, and the structured figure varies a lot from study to study (a standard deviation of about .19). Structure helps when it is done well, with relevant questions, a clear rubric and consistent scoring. A badly built structured interview is not automatically better than a good conversation.

Google reports similar results from its own practice. Its guide says structured assessments are more predictive than unstructured interviews, are associated with smaller differences between demographic groups, and were rated more favorably by candidates, including rejected ones. It also reports that interviewers saved about 40 minutes per interview. These are one company's reported results, not a controlled study, so treat them as supporting evidence rather than proof.

Why does structure help? Three reasons come up repeatedly:

- **Comparability.** Everyone answers the same questions, so differences in scores reflect differences between candidates, not differences between interviews.
- **Less snap judgment.** A rubric makes you look for evidence instead of confirming a first impression.
- **A written record.** Per-question notes make the decision easier to explain and review later.

## The practical middle: semi-structured interviews

Most teams do not need a rigid script. A **semi-structured interview** keeps a fixed core and leaves room to explore:

- Standardize **what you ask** (the core questions) and **how you score** (the rubric).
- Leave the **follow-up probes** open, so you can dig into an interesting answer.

In a technical interview, for example, every candidate gets the same five core questions, but your follow-ups depend on how each one answers. You still get comparable scores, and the conversation still feels like a conversation.

## When unstructured conversations still make sense

Unstructured conversations are fine when no hiring decision depends on them: exploratory chats, networking, informational interviews, or a relaxed team-fit conversation held in addition to a structured evaluation. They are a poor basis for choosing between candidates on their own.

## Mistakes that undo a structured interview

1. **Writing questions but no rubric.** Without descriptions of good and bad answers, two interviewers will still score differently.
2. **Rating from memory.** Score each answer right after it is given, while the details are fresh.
3. **Running out of time.** If time runs short and the last questions are skipped for some candidates but not others, you no longer have a like-for-like comparison. Give each question a time budget.
4. **Discussing before scoring.** On a panel, have everyone record ratings independently before anyone shares an opinion.
5. **Changing questions without a reason.** Refresh questions periodically so they do not leak, but not mid-round.
6. **Losing the record.** Ratings and notes that live in a notebook or an inbox cannot be found when HR asks for them months later.

For a step-by-step process, see [How to Run a Structured Interview](/blog/how-to-run-a-structured-interview). For the full range of formats, see [Types of Interviews](/blog/types-of-interviews).

## Why I built Fair Interviews

<!-- Author note: this section uses facts you told me. Edit it into your own voice, and add one specific example from a real interview if you can. First-hand detail is what makes the article stand out. -->

I interview candidates for an IT services company. For a long time my own process was unstructured by accident. I rarely prepared questions in advance, I asked whatever the resume suggested, and sometimes I ran out of time before covering what I had meant to. HR would then ask for a detailed report in Excel, and once I could not find an old report at all.

Fair Interviews is the tool I built to fix that for myself. You prepare a question kit with a time budget for each question, rate and take notes during the interview, and export the report to Excel afterwards.

> **Run your next interview with Fair Interviews.** It is an open-source tool for building reusable question kits, timing each question, rating answers and exporting the report to Excel. [Try it at fairinterviews.org](https://fairinterviews.org) or [view the code on GitHub](https://github.com/uvais724/fair-interviews).

## FAQ

### Are structured interviews better than unstructured interviews?

For predicting job performance, the research says yes on average. In the 2022 update by Sackett and colleagues, structured interviews averaged .42 against .19 for unstructured ones. The quality of the structure matters, though: relevant questions, a clear rubric and consistent scoring.

### What is a semi-structured interview?

A semi-structured interview uses a fixed set of core questions and a common scoring scale, but lets the interviewer ask open follow-up questions. It balances consistency with flexibility.

### Do structured interviews feel robotic?

They do not have to. The questions are fixed, but you can still be conversational, react to answers and ask follow-ups. Candidates in Google's reported experience rated structured interviews more favorably.

### How many questions should a structured interview have?

It depends on the length and the role. As a rule of thumb, aim for a handful of core questions that fit your time budget with room for follow-ups, such as five or six for a 60-minute technical interview, plus time for the candidate's own questions.

## Sources

- Sackett, Zhang, Berry & Lievens (2022), *Journal of Applied Psychology*. Summaries: [SIOP](https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance) and [Master HR](https://master-hr.com/insights/new-study-providing-updated-validity-estimates/)
- [Google re:Work: A guide to structured interviewing](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices)
