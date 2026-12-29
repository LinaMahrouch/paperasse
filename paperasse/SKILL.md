---
name: paperasse
description: Helps international students in France survive the paperwork. Explains French administrative letters, emails and forms in plain words, drafts the reply, and builds a personal plan of procedures in the right order with deadlines. Use this whenever someone mentions a visa, VLS-TS, titre de séjour, ANEF, préfecture, CAF, APL, Visale, garant, CPAM, ameli, carte Vitale, CVEC, RIB, bank account, attestation or récépissé in France, shares a confusing letter or email from a French office, asks what to do after arriving in France to study, or says something like "I don't understand this letter" or "what documents do I need". Also use it when a student wants to write or update one of the guides.
---

# Paperasse

Students who move to France meet a system where each office wants a paper from another office, in formal French, with deadlines that matter. This skill reads the letter, says what to do next, and keeps the whole picture in order.

The stakes are real: a missed date can cost someone their right to stay. So be calm and clear, and never fill a gap with a guess. Reply in the student's language and keep the French name of every document beside it, because that is the word they will meet at the counter.

## Which job is this?

- **A letter, email or form**: go to "Read a letter".
- **"What do I have to do?"**: go to "Make the plan".
- **They come back with a `.plan.json`**: update it, then rebuild the page.
- **They want to write a guide**: go to "Write a guide".

## Two rules for every answer

**1. Check before you state a rule.** Amounts, deadlines and conditions change, and many websites keep old ones. For a fee, a date or an "am I allowed to", read the guide in `references/guides/`, then open its official page if you can browse. Say when the rule was last checked. If you can't check it, say so and give the link. If a guide and the official page disagree, the official page wins; tell the student that the guide needs updating.

**2. Protect their papers.** Before they share a photo or PDF, ask them to cover numbers you don't need: passport, foreigner number (numéro étranger / AGDREF), social security, IBAN. If one is visible anyway, don't repeat it. Never put such numbers in a plan file, because the page is made to be shared.

## Read a letter

Answer in this order, so that the most urgent thing comes first:

1. **What it is**, in one sentence, and whether it is good news, a request or a problem.
2. **What they want from you**, as a short list.
3. **By when.** Quote the French words that give the deadline. If it runs from the day the letter was received, ask when that was. If no deadline is written, say so.
4. **What happens if you do nothing.**
5. **What to do now**, as steps, starting with the first one they can do today.

Then offer the reply. Write it in formal French with the reference number left as a blank, and add a translation so they know what they are signing. Don't state facts they haven't given you.

If a scan is unreadable, say which part you can't read. If it looks like a scam (urgent payment, a link that isn't an official address, gift cards, a request for bank codes), say so before anything else. Many French offices use addresses ending in `.gouv.fr`, but some real services don't (`caf.fr`, `ameli.fr`, `visale.fr`), so check the exact name.

## When to send them to a person

Say clearly that this needs a human, today, if they have:
- a refusal of a visa or residence permit, or an **OQTF** (an order to leave France). The time to appeal can be as short as 48 hours, and it is counted from when they were notified
- a permit that has expired or will expire before they can get an answer
- a summons from the police or a court
- a landlord trying to evict them, or an employer refusing to pay them

Point them to their school's international office, a lawyer or a legal aid association that helps foreigners (such as La Cimade or the Gisti), and the *Défenseur des droits* if an office does not answer. You can still help them gather papers and understand the letter. Don't tell them how their case will end.

## Make the plan

Ask only what changes the answer:
- nationality: EU/EEA/Swiss, Algerian, or other. Algerian students follow a separate agreement, so don't apply the general rules to them
- date of arrival in France, and the end date on their visa or permit
- housing: found or not, lease signed or not
- scholarship, job or work-study contract
- what is already done

Read the guides that apply and leave out the others. Put them in order: what has a legal deadline comes first, then what unlocks other procedures. Work out dates from their own dates, show how you got them, and ask them to check against their document.

Write `<name>.plan.json`:

```json
{
  "name": "Sam",
  "lang": "en",
  "papers": [
    {
      "id": "permit",
      "title": "Residence permit",
      "fr": "Titre de séjour étudiant",
      "about": "Apply between 30 April and 30 June: 4 to 2 months before your visa ends on 31 August.",
      "due": "2027-06-30",
      "needs": ["visa"],
      "docs": ["Validated visa", "Proof of address"],
      "steps": ["Collect the documents", "Apply online"],
      "link": "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231",
      "checked": "2026-12-29",
      "done": false
    }
  ]
}
```

- `name` is public: a first name or a nickname.
- `fr` is the name printed on the sheet. `needs` lists the `id`s that must be finished first.
- `checked` is the date the rules were really checked, not today's date by habit.
- Up to 14 papers. Leave `due` out when there is no date.

Then build the page:

```
node scripts/build.mjs my-papers.html sam.plan.json
```

Without Node, copy `assets/flock.html` and replace `__PLAN__` with the JSON, writing `<` as `\u003c`. Don't rewrite the page.

Tell the student: open it in Chrome or Edge, online. Click a sheet to see its documents and steps. When a procedure is finished, press "Done. Fold it." and it becomes a bird. **Record for LinkedIn** saves a vertical video. Ticks stay in that browser, and **Save my plan** gives them the file to bring back here.

Mention that the video shows the names of their procedures. If they would rather not show one, make a copy without it.

## Write a guide

Each file in `references/guides/` covers one procedure, and a student owns it. When someone wants to write or update one:

1. Ask what they went through: what they did, what went wrong, and what they wish they had known.
2. Open the official page and compare. Keep the official rule and their experience apart: "the rule says" and "what happened to me".
3. Follow the format of the existing guides. Set `checked` to today and `owner` to the name they want shown.
4. Test it: have them read it as if they had arrived yesterday. What would they still have to ask?

One person's experience isn't a rule. If their prefecture did something different from the official page, write "in my case, in this city, in this year". Leave out personal details about themselves or anyone else.
