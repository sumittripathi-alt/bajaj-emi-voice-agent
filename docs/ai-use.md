# How I used AI

I am not a developer. I spoke on every test call, typed the keys and approved each product choice. Claude suggested many of them, and [decisions.md](decisions.md) says which. AI wrote most of the words and all of the code.

| Tool | What it did |
|---|---|
| Claude, planning chat | Build pack, prompt fixes, call page, reading the call logs, this folder. It also filled in Bolna through my Chrome after I approved the values |
| Claude, build chat | One-page spec, setup sheet, pitch deck and test sheet |
| Gemini | One audit of my first eight calls, from the transcripts, rules and prompt. It did not hear the audio |
| Bolna | Runs the agent. The model on the call is gpt-5.4-mini |

## Prepared before the exam, on 22 December
- A general build pack, prompts for my chats, a tracker page and a first version of the call page, all made with Claude.
- I opened Aangan Desk, an older voice project of mine for an interior studio, to see what could be reused. The class rules needed no Telegram, email or database, so none of its code is here. The habit of testing against a written list came from it.

## What I did with Gemini's audit
| Gemini said | What I did |
|---|---|
| The waiting line is English in a Hindi call | Fixed. It now says "एक मिनट।" |
| The browser transfer kills the call | Fixed on the call page |
| The loan ID is sent in two formats | Fixed. Always LN- and six digits |
| The amount question got mixed with the final yes | Fixed. Only a yes to "Shall I note that?" counts |
| No limit on odd amounts | Fixed. Not zero, not more than the EMI |
| Second birthday was not checked again | Fixed |
| She could make up phone numbers, UPI IDs or reference numbers | Added three short rules |
| Call 8 did not test the change of date | Agreed. It is not counted as a pass |
| Wait longer before replying | Not done. The log shows it would not have caught my pauses |
| Turn off the office sound | Not done. I kept it |
| Lower the temperature | Not possible. Bolna locks it for this model |
| Check amounts in the backend | Not mine to change. It is the class API |
| The paid date may be invented | Checked. The API returns it in its message |
