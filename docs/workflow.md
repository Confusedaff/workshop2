# Workflow — step by step

## 1. Setup (once, by one person)
```
git init
git add .
git commit -m "Initial scaffold"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```
Add the other 7 people as collaborators on GitHub (Settings → Collaborators).

## 2. Everyone clones (once, by everyone else)
```
git clone <repo-url>
cd project
```

## 3. Each team creates their branch
```
git checkout main
git pull origin main
git checkout -b feature/<your-feature-name>
```
Use the exact branch names from the table below so they match each
team's folder:

| Team | Branch name              | Folder                          |
|------|---------------------------|----------------------------------|
| 1    | feature/login              | teams/team1-login/              |
| 2    | feature/dashboard           | teams/team2-dashboard/           |
| 3    | feature/api                 | teams/team3-api/                |
| 4    | feature/notifications       | teams/team4-notifications/       |

## 4. Build your feature
Edit files inside your team's folder only. Commit as you go:
```
git add .
git commit -m "Add login form"
```

## 5. Stay in sync with your teammate
Before you push, pull first so you don't overwrite your teammate's work:
```
git pull origin feature/<your-feature-name>
git push origin feature/<your-feature-name>
```

## 6. Open a Pull Request
On GitHub, open a PR from `feature/<your-feature-name>` into `main`.
Add a short description of what you built. Ask at least one other
team to glance at it before merging.

## 7. Merge into main
Once approved, merge the PR on GitHub (or locally):
```
git checkout main
git pull origin main
git merge feature/<your-feature-name>
git push origin main
```
Do this **one team at a time** so it's easy to watch what each merge
adds.

## 8. Everyone pulls the final result
```
git checkout main
git pull origin main
```
Open `index.html` — all four team features should now appear on the
same page.

## If you hit a merge conflict
This should only happen if two people on the *same* team edited the
same lines. Git will mark the conflicting section in the file like this:
```
<<<<<<< HEAD
your version
=======
their version
>>>>>>> feature/branch-name
```
Talk to your teammate, agree on the final version, delete the
`<<<<<<<`, `=======`, `>>>>>>>` markers, then:
```
git add <the file>
git commit
```
