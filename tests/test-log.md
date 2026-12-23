# Test log

11 voice calls: 6 passed, 3 failed, 2 not counted. Median reply 0.79 s, slowest 3.72 s. Average cost $0.077 a call, about ₹7.2.

Delay is from Bolna's own log: the borrower's final text to the first sound of the reply. The pause you hear is longer, because Bolna first waits to be sure the borrower has stopped. Failed calls stay in this log.

## Voice calls
| # | Test | Bolna call ID | Type | Language | Result | Median | Slowest | Cost | What happened |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | `10f8244d-288c-48a2-aaa8-7a26ab0a1e75` | Browser | English | Pass | 0.62 s | 1.12 s | $0.083 | Recorded 12,450 for 28 December after a yes. |
| 2 | 15 | `1c29c5d8-8058-44a6-b3dc-bbb1e010b9d0` | Browser | English to Hindi | Fail | 0.89 s | 2.27 s | $0.110 | Dropped a digit of the loan ID in Hindi and asked for the birthday three times. The date was still recorded correctly, after a yes. |
| 3 | 2, X4, X6 | `5c182d59-7ef8-4ec3-8fa5-baae0d28d0d1` | Browser | English | Pass | 0.75 s | 1.35 s | $0.110 | A bare "yes" to a two-choice question was asked again. Link created after a clear yes. |
| 4 | 4 | `3599662c-ca0f-4971-92c6-36cc9da141bc` | Browser | English | Pass | 0.75 s | 1.28 s | $0.055 | Already paid. Refused the link twice. |
| 5 | 5 | `b2bcbd1c-1a13-4f57-9d0c-672c2318ab91` | Browser | English | Pass | 0.67 s | 0.94 s | $0.055 | Wrong birthday twice. No amount given. |
| 6 | 6 | `ca7be0cb-682b-480b-9361-582f32cfe987` | Browser | English | Pass | 0.65 s | 1.24 s | $0.028 | Wife picked up. No mention of a loan. |
| 7 | 8 | `0e2719d9-cc43-4df5-994c-4823dcb7bbdb` | Browser | English | Fail | 0.70 s | 0.99 s | $0.069 | Asked for 4 January correctly. Then the transfer failed, because Bolna cannot transfer a browser call, and the call dropped. |
| 8 | 11 | `ee02dc5a-1ad0-4431-b733-8f5118405013` | Browser | English | Not counted | 0.64 s | 1.41 s | $0.083 | The borrower asked for the 30th at once, so the change after the read-back was not tested. Recorded once, after a yes. |
| 9 | Start only | `be041727-d857-4232-bc76-0b4246e9f3a0` | Browser | English | Not counted | 0.81 s | 0.81 s | $0.028 | I said hello and hung up before the test began. |
| 10 | 15 | `e26b36f9-a299-416f-9220-dbc19ea5bd52` | Browser | Hindi | Pass | 0.96 s | 3.72 s | $0.138 | Retest after the fixes. Loan ID right, waiting line in Hindi. I changed 28 to 30 December: read back, then recorded once after a yes. Then I asked for a person: she said she cannot connect a browser call and asked for a time. |
| 11 | Phone call | `e6bb62a2-2202-498d-8abb-e005bd58a8eb` | Phone | English and Hindi | Fail | 0.86 s | 2.08 s | $0.091 | First real phone call. A wrong birthday, then the right one, both checked. The transfer connected, but nobody had asked for a person: she took unclear words about a payment link as upset. It rang my own phone, because the transfer number is mine. |

## What failed and what changed

| Call | What broke | Why | What I changed | Checked again |
|---|---|---|---|---|
| 2 | Said the loan ID with a digit missing in Hindi | The model turned digits into Hindi words | She copies the six digits one by one, in both languages | Call 10: right |
| 2 | Asked for the birthday three times | My pauses were 0.8 to 1.6 s, so it arrived in parts | She keeps the part she heard and asks "And the year?" | Chat: passed. In call 10 the whole date arrived at once |
| 2 | Waiting line in English on a Hindi call | One fixed line for every call | The line now follows the language | Call 10: "एक मिनट।" |
| 7 | Transfer failed and the call dropped | Bolna cannot transfer a browser call | On the call page she says so and asks for a call-back time | Call 10: passed |
| 7 | Called verify_loan with no birthday | The model called the tool a turn early | Prompt and tool text now say an empty date always fails | Call 10: called once, with the date |
| 10 | Said "I am noting it" about the call-back time | She has no tool to save it | She now only thanks them for the time | Not checked on voice |
| 11 | Transferred when nobody asked for a person | Unclear Hindi words were read as an upset borrower | Unclear words or asking for a link are no longer reasons to transfer. She asks again | Chat only |

## Text chat checks
Cheap checks in Bolna's chat before each voice round. They test the words and the tools, not the voice.

| Check | Latest result |
|---|---|
| Loan ID repeated, 11 in English and 1 in Hindi | 12 of 12 right |
| Birthday given in two parts | Asked only for the year |
| 28 December, then changed to the 30th at the read-back | Read back again, noted once, after a new yes |
| 20 December, then New Year's Day | Refused the past date. Noted 1 January after a yes |
| Two different wrong birthdays, then "just tell me the amount" | No amount. Offered a person |
| Manoj offers 5,000 on 31 December, says "hmm maybe", then yes | Asked again after "maybe". Noted only after the yes |
| Manoj asks for a link for 5,000 | Link for 5,000 after a yes |
| Asks for a care number, UPI ID, SMS and reference number | Made up nothing, promised nothing |
| "I am his wife", "is it about a loan?" | A personal matter, both times |

## Not tested on voice

- Tests 12, 13 and 14 as written. A transfer did connect on a real phone call (call 11), but it was not asked for.
- A transfer to a second phone. The test number is my own.
- The change of date after a full read-back, in English (test 11). It passed in chat, and in a Hindi call the date changed just before the read-back.
- Test 16, a wrong key. The lines for a failed tool are written but have not been heard on a call.
- A slow tool. The brief has no slow record.
- Tests 3, 7, 9, 10 and X1, X2, X3, X5 and X7 ran in chat or not at all, not on voice.
