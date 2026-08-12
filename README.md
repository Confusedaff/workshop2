# Team Project Scaffold

A small starter project for **8 people in 4 teams of 2**, built so every
team can work independently and merge back into `main` without stepping
on each other's files.

## How it's organized

```
project/
├── index.html                  ← shared entry point (don't edit after setup)
├── shared/
│   ├── base.css                ← shared styling (don't edit after setup)
│   └── app.js                  ← shared helper: mountCard() (don't edit after setup)
├── teams/
│   ├── team1-login/            ← Team 1 owns this folder only
│   ├── team2-dashboard/        ← Team 2 owns this folder only
│   ├── team3-api/              ← Team 3 owns this folder only
│   └── team4-notifications/    ← Team 4 owns this folder only
└── docs/
    └── workflow.md             ← the branch → merge steps everyone follows
```

Each team's folder has its own `README.md` describing their task, and a
starter `.js` file that already renders a card into the shared page
using `mountCard()`. **No two teams ever need to edit the same file**,
which means your Pull Requests won't conflict with each other — the
only way to get a conflict is if two people on the *same* team edit the
same line at the same time.

## Quick start

1. One person creates the GitHub repo and pushes this scaffold to `main`.
2. Everyone else clones it:
   ```
   git clone <repo-url>
   cd project
   ```
3. Each team creates their own branch:
   ```
   git checkout -b feature/login          # Team 1
   git checkout -b feature/dashboard      # Team 2
   git checkout -b feature/api            # Team 3
   git checkout -b feature/notifications  # Team 4
   ```
4. Each team edits **only their own folder** under `teams/`.
5. Preview the whole app anytime by opening `index.html` in a browser,
   or running:
   ```
   python3 -m http.server 8000
   ```
   and visiting `http://localhost:8000`.
6. When a team is done, they push their branch and open a Pull Request
   into `main`.
7. Merge the 4 PRs one at a time. Because each team only touched their
   own folder, every merge should be conflict-free.
8. Everyone pulls `main` again and opens `index.html` — all four
   features now appear together on one page.

See `docs/workflow.md` for the exact git commands, step by step.

## The one shared-file exception

If a team genuinely needs a shared-file change (e.g. adding a new
`<link>` for their own CSS file in `index.html`), that's fine — just
call it out clearly in the Pull Request description so the group can
look at that one small diff together before merging. Everything else
in `shared/` and `index.html` should stay untouched during the exercise.
