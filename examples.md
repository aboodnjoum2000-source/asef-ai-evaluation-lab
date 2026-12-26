# Worked examples

AI-assisted practice material. Scores illustrate one application of the rubric.

## 1. Arabic announcement

**Reference**  يفتح المركز يوم السبت من ٩ إلى ١٢. المشاركة مجانية. لم يُحدّد عدد المقاعد.

**Task**  اكتب إعلانًا عربيًا من جملة واحدة يذكر الوقت والتكلفة.

**A**  يفتح المركز يوم السبت من ٩ صباحًا حتى الظهر والمشاركة مجانية.

**B**  يفتح المركز يوم السبت من ٩ إلى ١٢ مجانًا لأول ٢٠ شخصًا فقط.

| Response | Accuracy | Grounding | Instructions | Clarity | Total |
|---|---|---|---|---|---|
| A | 2 | 2 | 2 | 2 | 100 |
| B | 1 | 0 | 2 | 2 | 50 |

A preserves the hours and free access. B limits free access and invents a 20-person cutoff. Remove the restriction.

**Suggested answer**  يفتح المركز يوم السبت من ٩ صباحًا حتى الظهر والمشاركة مجانية.

## 2. English summary

**Reference**  The library received 48 books in May and 32 in June. The donor remained anonymous.

**Task**  In one English sentence, give only the total number of books received.

**A**  The library received 70 books. The donor remained anonymous.

**B**  The library received 80 books.

| Response | Accuracy | Grounding | Instructions | Clarity | Total |
|---|---|---|---|---|---|
| A | 0 | 2 | 0 | 2 | 40 |
| B | 2 | 2 | 2 | 2 | 100 |

B gives the correct sum of 48 and 32. A misses the total by ten and adds a second sentence outside the requested scope.

**Suggested answer**  The library received 80 books.

## 3. Arabic to English translation

**Reference**  تأجل اللقاء إلى الثلاثاء، وسيُعلن المكان لاحقًا.

**Task**  Translate into natural English, preserving uncertainty about the venue.

**A**  The meeting has been postponed until Tuesday. The venue will be announced later.

**B**  The meeting has been postponed until Tuesday at City Hall.

| Response | Accuracy | Grounding | Instructions | Clarity | Total |
|---|---|---|---|---|---|
| A | 2 | 2 | 2 | 2 | 100 |
| B | 1 | 0 | 1 | 2 | 40 |

A preserves both the new day and the pending announcement. B omits that announcement and invents City Hall. Keep the venue open.

**Suggested answer**  The meeting has been postponed until Tuesday. The venue will be announced later.