# AI prompts

The prompts I wrote to Claude Code (Claude Opus 5.5) while working on this assignment, in order.

**Date:** 30 November 2026
**Branch:** `feature/login`

| # | Prompt | Result |
|---|--------|--------|
| 1 | yo | Greeting. |
| 2 | where are we working rn? which file and which repository? | Claude showed the project folder, repo, branch and open file. |
| 3 | why can i run dev? | `node_modules` was missing, so Claude ran `npm install`. |
| 4 | i still cant run it | Vite worked on Claude's side, so the cause was the terminal being in the wrong folder. |
| 5 | says this *(pasted npm `ENOENT` error: could not read `package.json`)* | Confirmed npm was running in a folder without `package.json`. |
| 6 | i still cant run dev | The terminal was in `development3/ss`, a duplicate copy. Fixed by running npm in the right folder. |
| 7 | ok it works now. lets code and add a login / sign in button on the top right corner insted of upgrade | Replaced the Upgrade button with a Log in button with a user icon. |
| 8 | git add . / git commit -m "Add login and sign up page" / git push -u origin add-login-signup — is this the right way to push what i just did? i think the orign is wrong | The branch name didn't exist and the commit message didn't match the change. Push to `feature/login` instead. |
| 9 | lets add sign in button too on the top right | Added a Sign up button next to Log in and made the top bar fit on mobile. |
| 10 | the push didnt work | The commit was local only. The test push was fine, so the branch name used was likely wrong. |
| 11 | now lets put the pic of the hero / playlist to the right and the information to the left side. | Swapped the hero layout: text on the left, album cover on the right. |
| 12 | the push didnt work again | The commit was local only. The push setup was fine, so check the folder the terminal is in. |
| 13 | add a AI.md file and put the promts that i worte to you in it. | Created this file. |
