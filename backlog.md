# Study To-Go Backlog

## Board Setup

Labels: cards, ai-tool, ui, testing, setup, docs, high, medium, low

Columns: To Do, In Progress, In Review, Done

| Milestone | Dates |
|---|---|
| Sprint 1 | Sep 8 to Oct 4 |
| Sprint 2 | Oct 5 to Oct 18 |
| Sprint 3 | Oct 19 to Nov 1 |
| Sprint 4 | Nov 2 to Nov 15 |
| Sprint 5 | Nov 16 to Nov 29 |
| Sprint 6 (Ticket 5: Sprint 2 Demo) | Dec 2 to Dec 7 |

> Schedule update (Dec 2): The original plan ended Nov 29. Dates in Sprints 1 to 5 are kept as the original plan. Unfinished work moved into Sprint 6 with new dates. See the Sprint 6 section at the bottom.

---

# Sprint 1

### Set up coding space
**Assigned:** Everyone · **Labels:** setup, high · **Due:** 9/21
```
Everyone needs to be able to clone the repo and run it on their own computer.

Done when:
* [ ] Everyone accepted the repo invite
* [ ] Everyone cloned the repo and can run it
* [ ] Everyone pushed a test commit on their own branch
```

### Set up website/app
**Assigned:** Lucia · **Labels:** setup, high · **Due:** 9/30
```
Set up the base project so the team has something to build on.

Done when:
* [ ] Project is created with the framework we picked
* [ ] Folders match what the README says
* [ ] .gitignore and .env.example are added
* [ ] App runs and shows a home page
* [ ] README setup steps actually work
```

### Code basic mechanics
**Assigned:** Lucas · **Labels:** cards, high · **Due:** 10/5
```
Get the main logic working for saving and loading decks and cards.

Done when:
* [ ] Decks have a name and cards have a front and back
* [ ] Decks and cards can be saved and loaded
* [ ] Cards can be added, edited, and deleted
* [ ] Merged into main through a pull request
```

### Write README
**Assigned:** Mylik · **Labels:** docs, high · **Due:** 9/25
```
Write a README so anyone can understand the project and set it up.

Done when:
* [ ] Says what the project is at the top
* [ ] Has setup and run steps
* [ ] Has rules for branches, commits, and pull requests
* [ ] Lists team members and roles
```

### Set up project board
**Assigned:** Lawson · **Labels:** setup, high · **Due:** 9/25
```
Make a GitHub Project so we can track who is working on what.

Done when:
* [ ] Project is linked to the repo and everyone is added
* [ ] Columns, labels, and sprint milestones are made
* [ ] All tasks from the Scrum plan are added and assigned
```

---

# Sprint 2

### Create cards
**Assigned:** Henry · **Labels:** cards, high · **Due:** 10/15
```
Users can make their own flashcard decks.

Done when:
* [ ] User can make and name a new deck
* [ ] User can add, edit, and delete cards
* [ ] Empty cards can't be saved
* [ ] Cards are still there after refreshing
```

### Add AI tool to flashcards
**Assigned:** Lucia · **Built by:** Lawson (PR #39) · **Labels:** ai-tool, high · **Due:** 10/17
```
Users can paste their notes and the AI makes flashcards from them.

Done when:
* [ ] AI API is connected and the key is kept in .env
* [ ] User can paste notes and click Generate
* [ ] User can edit or delete the cards before saving them
* [ ] Shows an error message if the AI doesn't respond
```

### Add AI assistant
**Assigned:** Mylik, Henry · **Labels:** ai-tool, high · **Due:** 10/25
```
Users can ask an AI assistant questions about what they're studying.

Done when:
* [ ] There's a chat box where users can ask questions
* [ ] The assistant knows which deck the user is on
* [ ] Chat history stays while the user is on the page
* [ ] Shows loading while waiting and an error if it fails
```

### Improve UI and add search
**Assigned:** Lucas, Mylik · **Labels:** ui, medium · **Due:** 10/26
```
Users can search through their decks and cards.

Done when:
* [ ] Search bar on the decks page
* [ ] Results update while typing
* [ ] Shows "No results" if nothing matches
* [ ] Pages look consistent
```

### Add navigation buttons
**Assigned:** Lucia · **Labels:** ui, medium · **Due:** 10/20
```
Users can move between pages easily.

Done when:
* [ ] Nav bar links to Home, My Decks, Study, and AI Assistant
* [ ] Current page is highlighted
* [ ] Back and next buttons work in study mode
* [ ] Works on both computer and phone screens
```

### Add features for cards
**Assigned:** Lawson · **Labels:** cards, medium · **Due:** 10/25
```
Users can flip cards and keep track of which ones they know.

Done when:
* [ ] Clicking a card flips it
* [ ] User can mark a card as Known or Still Learning
* [ ] Deck shows how many cards are known
* [ ] User can shuffle the deck
```

---

# Sprint 3

### Practice mode with AI
**Assigned:** Lawson · **Labels:** ai-tool, medium · **Due:** 11/2
```
The AI quizzes users on their deck.

Done when:
* [ ] User can start practice from any deck
* [ ] AI asks questions based on the cards
* [ ] AI says if the answer is right and explains why
* [ ] Shows a score at the end
```

### Review answer tab
**Assigned:** Lucas, Henry · **Labels:** ui, medium · **Due:** 11/15
```
Users can look back at their answers from practice.

Done when:
* [ ] Review tab shows past practice results
* [ ] Shows the question, the user's answer, and the right answer
* [ ] Wrong answers are highlighted
* [ ] User can redo only the ones they missed
```

### Test cards
**Assigned:** Everyone · **Labels:** testing, high · **Due:** 10/31
```
Make sure all the card features work.

Done when:
* [ ] Tested making, editing, deleting, flipping, and progress
* [ ] Tested empty decks and really long text
* [ ] Any bugs are added as new issues
```

---

# Sprint 4

### Test AI tools
**Assigned:** Everyone · **Labels:** testing, high · **Due:** 11/8
```
Make sure the AI features work and handle errors.

Done when:
* [ ] Tested the card generator, assistant, and practice mode on different topics
* [ ] Tested with no internet and empty input
* [ ] Any bugs are added as new issues
```

---

# Sprint 5

### Final UI styling and polish
**Assigned:** Everyone · **Labels:** ui, medium · **Due:** 11/20
```
Clean up the look of the app.

Done when:
* [ ] Colors, fonts, and spacing match on every page
* [ ] Works on computer and phone screens
* [ ] Screenshots are added to the README
```

### Test UI
**Assigned:** Everyone · **Labels:** testing, high · **Due:** 11/26
```
Make sure every page and button works.

Done when:
* [ ] Every page and link is tested
* [ ] Tested in at least two browsers
* [ ] Any bugs are added as new issues
```

### Fix last minute bugs
**Assigned:** Everyone · **Labels:** high · **Due:** 11/28
```
Fix everything that's still broken before we submit.

Done when:
* [ ] All bug issues are fixed or noted
* [ ] App runs from a fresh clone using the README
```

### Final product and submission
**Assigned:** Everyone · **Labels:** docs, high · **Due:** 11/29
```
Finish up and turn it in.

Done when:
* [ ] Everything is merged into main
* [ ] README is up to date
* [ ] All tickets are in Done
* [ ] Submitted on Canvas
```

---

# Status Check (Dec 2)

Owners: please confirm your row and tick your checkboxes above if it's done.

| Task | Owner | Planned due | Status |
|---|---|---|---|
| Set up coding space | Everyone | 9/21 | Done |
| Set up website/app | Lucia | 9/30 | Done |
| Code basic mechanics | Lucas | 10/5 | Done (decks and cards save in localStorage) |
| Write README | Mylik | 9/25 | Done |
| Set up project board | Lawson | 9/25 | Owner to confirm |
| Create cards | Henry | 10/15 | Done |
| Add AI tool to flashcards | Lucia (planned), Lawson (built) | 10/17 | Done by Lawson (PR #39), task moved during the sprint |
| Add AI assistant | Mylik, Henry | 10/25 | Owner to confirm |
| Improve UI and add search | Lucas, Mylik | 10/26 | Done Oct 30 (search added) |
| Add navigation buttons | Lucia | 10/20 | Done (highlighting fixed Dec 2, PR #44) |
| Add features for cards | Lawson | 10/25 | Done (flip, known, shuffle) |
| Practice mode with AI | Lawson | 11/2 | Done (AI Practice Questions, PR #39) |
| Review answer tab | Lucas, Henry | 11/15 | Not started, moved to Sprint 6 |
| Test cards | Everyone | 10/31 | Partly done (unit tests), moved to Sprint 6 |
| Test AI tools | Everyone | 11/8 | Moved to Sprint 6 |
| Final UI styling and polish | Everyone | 11/20 | Moved to Sprint 6 |
| Test UI | Everyone | 11/26 | Moved to Sprint 6 |
| Fix last minute bugs | Everyone | 11/28 | Moved to Sprint 6 |
| Final product and submission | Everyone | 11/29 | Moved to Sprint 6 |

---

# Sprint 6 (Ticket 5: Sprint 2 System Prototype Demo)

**Dates:** Dec 2 to Dec 7 · **Week Leader:** Lucia

Everyone keeps their own task. Update your ticket every day you work on it.

### Sprint 6 planning
**Assigned:** Lucia (lead), Everyone · **Labels:** docs, high · **Due:** 12/3
```
Agree on Sprint 6 tasks and the review session time.

Done when:
* [ ] Everyone confirmed their task and due date
* [ ] Review session time is set
* [ ] Decided if the User Guideline is one group PDF or one each
```

### Review answer tab
**Assigned:** Lucas, Henry · **Labels:** ui, medium · **Due:** 12/5
```
Users can look back at their answers from practice.

Done when:
* [ ] Review tab shows past practice results
* [ ] Shows the question, the user's answer, and the right answer
* [ ] Wrong answers are highlighted
* [ ] User can redo only the ones they missed
```

### Test cards, AI tools, and UI
**Assigned:** Everyone · **Labels:** testing, high · **Due:** 12/5
```
Each person tests their own feature, then one other feature.

Done when:
* [ ] Every page and button is tested in at least two browsers
* [ ] AI features tested with empty input and no internet
* [ ] Any bugs are added as new issues
```

### Final UI styling and polish
**Assigned:** Everyone · **Labels:** ui, medium · **Due:** 12/5
```
Done when:
* [ ] Colors, fonts, and spacing match on every page
* [ ] Works on computer and phone screens
* [ ] Screenshots are added to the README
```

### Review session and system demo
**Assigned:** Lucia (lead), Everyone · **Labels:** high · **Due:** 12/6
```
1.5 hour code review. Everyone must attend.

Done when:
* [ ] Each person walks through and demos their own part
* [ ] 2 minute full system demo is practiced
* [ ] Bugs found are added as new issues
```

### Fix bugs from review
**Assigned:** Everyone · **Labels:** high · **Due:** 12/6
```
Done when:
* [ ] All bug issues are fixed or noted
* [ ] App runs from a fresh clone using the README
* [ ] CI passes on main
```

### User Guideline and submission
**Assigned:** Everyone · **Labels:** docs, high · **Due:** 12/7 8am
```
Done when:
* [ ] User Guideline PDF explains how to use every feature
* [ ] Follows the Artifacts Standard Formatting
* [ ] Submitted on Canvas before Monday 8am
```
