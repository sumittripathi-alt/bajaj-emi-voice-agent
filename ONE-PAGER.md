# One safe EMI reminder call

**For:** the head of customer support at Bajaj Finance.
**Problem:** reminder calls are short, repeated and strict. One slip can tell a family member about a loan, or note a promise nobody made.

## What Asha does
1. Asks for the registered customer. Anyone else hears only "a personal matter".
2. Checks loan ID and date of birth. No amount before both match.
3. Says the EMI and due date.
4. Notes a date or creates a payment link, only after reading it back and hearing a clear yes.
5. Sends disputes, job loss and "let me talk to a person" to a person.

She speaks English and Hindi.

## What she will not do
No threats, no penalties, no discounts, no guesses. If the tool did not return it, she says she does not have it.

## Proof
| | |
|---|---|
| Voice calls | 10: 6 passed, 2 failed, 2 not counted |
| Reply time in Bolna's log | 0.78 s median, 3.72 s slowest |
| Cost per call | $0.076, about ₹7.0 |
| Cost per resolved call | ₹11.7 across 6 resolved calls. These were scripted test calls |

Rate used: 1 USD = ₹92.8 on 23 December 2026.

## Risks
| Risk | Guardrail |
|---|---|
| The wrong person hears about the loan | Nothing before both details match |
| It acts without a yes | Read-back first. "Hmm" is not a yes. Any change means a new read-back |
| It pressures someone in hardship | Straight to a person |

**What remains:** the opening line names Bajaj Finance, so family can guess. Compliance should approve it before any live call.

## Ask
A four-week pilot with 5,000 borrowers whose EMI is due in the next 7 days, beside a matched group called by people.
**Go** if the cost per resolved call is lower, with zero safety breaches. **Stop at once** if loan details reach the wrong person, or a date is noted without a yes.
