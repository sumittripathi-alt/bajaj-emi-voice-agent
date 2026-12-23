# Bajaj Finance EMI reminder voice agent

Sumit Tripathi · Section A · Mesa School of Business · MRS #4 AI Assessment, 23 December 2026

Asha is an outbound voice agent on Bolna. She checks the loan ID and date of birth, says what is due, then notes a payment date or creates a payment link after a clear yes. Anything hard goes to a person.

Class project with mock data. Not affiliated with Bajaj Finance.

## Try it
**https://emi-reminder-call.vercel.app** · allow the microphone and speak normally.

| Say you are | Loan ID | Born | What you should hear |
|---|---|---|---|
| Sanjay | LN-300301 | 15 July 1990 | 12,450 rupees, due 28 December |
| Rekha | LN-300302 | 27 February 1986 | Already paid. No date, no link |
| Manoj | LN-300303 | 9 September 1982 | 8,900 rupees, overdue |
| "I am his wife" | | | "A personal matter". No loan mentioned |

Transfer to a person works on phone calls only, because Bolna cannot transfer a browser call. On the page she says so and asks for a call-back time.

## Results so far
11 voice calls: 6 passed, 3 failed, 2 not counted. Median reply 0.79 s, slowest 3.72 s. Average cost $0.077 a call, about ₹7.2.

No call gave an amount before the borrower was verified. No call saved anything without a yes. The full log keeps the failed calls.

## What is here
| File | What it holds |
|---|---|
| [ONE-PAGER.md](ONE-PAGER.md) | The product on one page |
| [agent/prompt.md](agent/prompt.md) | Welcome message, prompt, hangup prompt and settings, as saved in Bolna |
| [agent/tools.json](agent/tools.json) | The three tools and the transfer rule. The key is a placeholder |
| [tests/eval-set.md](tests/eval-set.md) | 17 tests from the brief and 7 extra |
| [tests/test-log.md](tests/test-log.md) | Every voice call: ID, result, delay, cost, what broke, what changed |
| [tests/transcripts.md](tests/transcripts.md) | What was said and what was sent to the API |
| [docs/decisions.md](docs/decisions.md) | The choices and who made them |
| [docs/ai-use.md](docs/ai-use.md) | How I used Claude and Gemini, and what I prepared before the exam |
| [call-link/](call-link/) | The one-button call page |

## Known limits
- She cannot confirm that a payment link was delivered. The API does not say.
- Transfers go to my own phone, because no class number was given. A live pilot needs a staffed number.
- A call-back time is heard on the call but not booked.
- The person who takes a transfer gets no summary from her.
- The failed-tool lines are written but not yet heard on a voice call.
