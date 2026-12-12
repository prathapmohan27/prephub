import type { AnswerMap } from './answer.model';

export const answers: AnswerMap = {
  'git-merge-vs-rebase': {
    summary:
      'Both integrate changes from one branch into another. **Merge** keeps history as it happened and adds a merge commit that joins the two lines. **Rebase** replays your commits on top of the target branch, giving a straight line but creating new commits with new hashes. Rebase your own unpublished work to keep it current and clean; merge (or squash-merge) to bring finished work into a shared branch, and never rebase commits other people have already built on.',
    sources: [
      { label: 'Git docs: git-rebase', url: 'https://git-scm.com/docs/git-rebase' },
      { label: 'Git docs: git-merge', url: 'https://git-scm.com/docs/git-merge' },
    ],
    details: [
      {
        type: 'paragraph',
        text: "Say `feature` branched from `main` at commit B, and both have moved on since. Merging `main` into `feature` (or `feature` into `main`) creates a commit M with two parents. Rebasing `feature` onto `main` takes your commits C and D, and re-applies them after the latest `main` commit as new commits C' and D'.",
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# Before
#   A---B---E---F        main
#        \\
#         C---D          feature

git switch feature && git merge main
#   A---B---E---F
#        \\       \\
#         C---D---M      feature  (history preserved, extra merge commit)

git switch feature && git rebase main
#   A---B---E---F---C'---D'   feature  (linear, C and D rewritten)`,
      },
      { type: 'heading3', text: 'When to use which' },
      {
        type: 'bullets',
        items: [
          '**Rebase** your local or personal feature branch onto the latest `main` before opening or updating a pull request. Reviewers see your changes on top of current code, and the history reads cleanly.',
          '**Merge** when integrating into a shared branch, or when the true history matters (for example, a long-lived release branch).',
          '**Squash merge** (a pull request setting on most hosts) turns the whole branch into one commit on `main`. It keeps `main` readable when individual commits are noisy, at the cost of losing the step-by-step history.',
          'Many teams combine them: rebase while working, then squash-merge or fast-forward when the pull request lands.',
        ],
      },
      { type: 'heading3', text: 'The golden rule' },
      {
        type: 'paragraph',
        text: 'Do not rebase commits that others have pulled. Rebase creates new commits; anyone who based work on the old ones now has diverged history, duplicate commits and painful conflicts. On your own branch this is fine, but you must update the remote with `git push --force-with-lease`.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: saying rebase is "cleaner, so always use it". Rebase rewrites history and can hide when work was actually integrated; merge commits are also easier to revert as one unit. The right answer depends on whether the commits are shared.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: draw the before/after graph. Then state the rule (rebase private work, merge shared work) and mention `--force-with-lease` for pushing a rebased branch.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is a fast-forward merge, and when does Git do one?',
          'During a rebase, which side is "ours" and which is "theirs"?',
          'How do you undo a rebase that went wrong? (`git reflog`, then reset to the entry before it)',
        ],
      },
    ],
  },

  'git-resolving-merge-conflicts': {
    summary:
      'A conflict happens when both sides changed the same lines (or one side deleted a file the other edited) and Git cannot decide. Run `git status` to see the conflicted files, open each one, decide what the code should be (often a combination of both sides, not just one), remove the conflict markers, then run the build and tests before `git add` and `git merge --continue` or `git rebase --continue`. If it goes wrong, `--abort` returns you to where you started.',
    sources: [
      { label: 'Git docs: git-merge', url: 'https://git-scm.com/docs/git-merge' },
      { label: 'Pro Git: Rerere', url: 'https://git-scm.com/book/en/v2/Git-Tools-Rerere' },
    ],
    details: [
      { type: 'heading3', text: 'Step by step' },
      {
        type: 'numbered',
        items: [
          '`git status` lists files under "Unmerged paths".',
          'Open a file. Git marks each conflict with `<<<<<<<`, `=======` and `>>>>>>>`.',
          'Understand **both** changes: read the commits (`git log --merge -p <file>`) if the intent is not obvious. Ask the other author when in doubt.',
          "Write the correct result and delete the markers. Your editor's merge view helps, but you still decide.",
          'Build and run the tests: a textually clean merge can still be logically broken.',
          '`git add <file>` for each one, then `git merge --continue` (or `git rebase --continue`).',
        ],
      },
      {
        type: 'code',
        lang: 'bash',
        code: `<<<<<<< HEAD
const TIMEOUT_MS = 5000;
||||||| base
const TIMEOUT_MS = 3000;
=======
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS ?? 3000);
>>>>>>> feature/configurable-timeout

# Correct resolution keeps both intents: configurable, new default
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS ?? 5000);`,
      },
      {
        type: 'paragraph',
        text: 'The middle `|||||||` section shows the common ancestor. It appears when you set `git config --global merge.conflictStyle zdiff3` (or `diff3`), and it makes conflicts much easier to judge, because you can see what each side changed rather than only the two results.',
      },
      { type: 'heading3', text: 'Useful tools' },
      {
        type: 'bullets',
        items: [
          '`git checkout --ours <file>` / `--theirs <file>` takes one whole side. Careful: during a **rebase** the sides are swapped. "Ours" is the branch you are rebasing onto, "theirs" is your commit being replayed.',
          '`git merge --abort` / `git rebase --abort` returns to the state before you started.',
          '`git rerere` ("reuse recorded resolution") remembers how you resolved a conflict and re-applies it next time, which helps when rebasing a long branch repeatedly.',
          'For lock files (`package-lock.json`), do not hand-merge: take one side and regenerate with `npm install`.',
        ],
      },
      { type: 'heading3', text: 'Avoiding conflicts' },
      {
        type: 'bullets',
        items: [
          'Keep branches short-lived and pull in `main` often.',
          'Keep pull requests small and focused; avoid mixing refactors with features.',
          'Let a formatter own whitespace and style, so reformatting does not touch every line.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: accepting "theirs" or "ours" for everything to make the conflict go away. That silently drops someone\'s change. Resolve each hunk on purpose, then test.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'The merge had no conflicts but the build broke. How is that possible? (semantic conflict: e.g. one side renamed a function, the other added a new call to the old name)',
          'How would you resolve a conflict in a generated or lock file?',
        ],
      },
    ],
  },

  'git-undo-changes': {
    summary:
      'Pick the tool by where the change is. Uncommitted edits: `git restore <file>` (discard) or `git restore --staged <file>` (unstage). Last commit not yet pushed: `git commit --amend` to fix it, or `git reset` to undo it (`--soft` keeps changes staged, `--mixed` keeps them unstaged, `--hard` discards them). Already pushed and shared: `git revert`, which adds a new commit that undoes the old one without rewriting history.',
    sources: [
      { label: 'Git docs: git-reset', url: 'https://git-scm.com/docs/git-reset' },
      { label: 'Git docs: git-revert', url: 'https://git-scm.com/docs/git-revert' },
      { label: 'Git docs: git-restore', url: 'https://git-scm.com/docs/git-restore' },
    ],
    details: [
      { type: 'heading3', text: 'By situation' },
      {
        type: 'bullets',
        items: [
          '**Edited a file, want the last committed version back:** `git restore src/app.ts`.',
          '**Staged something by mistake:** `git restore --staged src/app.ts` (the edit stays in your working tree).',
          '**Typo in the last commit message or forgot a file:** stage the fix, then `git commit --amend`.',
          '**Last two commits were wrong, not pushed:** `git reset --soft HEAD~2` and recommit, or `git reset --hard HEAD~2` to throw them away.',
          '**A pushed commit broke production:** `git revert <sha>`, push, deploy. The history shows both the mistake and the fix.',
        ],
      },
      { type: 'heading3', text: 'The three reset modes' },
      {
        type: 'code',
        lang: 'bash',
        code: `git reset --soft HEAD~1   # move the branch back; changes stay staged
git reset --mixed HEAD~1  # (default) move back; changes stay in files, unstaged
git reset --hard HEAD~1   # move back and discard the changes entirely`,
      },
      {
        type: 'paragraph',
        text: '`reset` moves the branch pointer, so the commits disappear from the branch. That is fine locally but rewrites history for anyone who already has those commits. `revert` is the safe choice for shared branches.',
      },
      { type: 'heading3', text: 'Reverting a merge commit' },
      {
        type: 'code',
        lang: 'bash',
        code: `# -m 1 means "keep parent 1 (main) as the mainline, undo what the merge brought in"
git revert -m 1 <merge-sha>`,
      },
      {
        type: 'paragraph',
        text: 'Watch out: after reverting a merge, Git considers those commits already merged. Merging the branch again later brings in nothing; you must first revert the revert.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: `git reset --hard` with uncommitted work you wanted. Committed work can usually be recovered from the reflog; uncommitted, unstashed changes cannot.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: frame the answer around "has it been pushed?". Rewrite local history freely, never rewrite shared history, and use revert for anything others may have pulled.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is the difference between `git restore`, `git checkout -- <file>` and `git reset <file>`?',
          'How do you undo a `git reset --hard`?',
        ],
      },
    ],
  },

  'git-recover-lost-work': {
    summary:
      'Almost nothing committed is truly lost. `git reflog` records every position `HEAD` (and each branch) has pointed to, including after resets, rebases and deleted branches. Find the entry from before the mistake, then create a branch there (`git branch rescue <sha>`) or reset to it. Reflog entries are local and expire (by default after 90 days, or 30 for unreachable commits), and work that was never committed or stashed cannot be recovered this way.',
    sources: [{ label: 'Git docs: git-reflog', url: 'https://git-scm.com/docs/git-reflog' }],
    details: [
      { type: 'heading3', text: 'Recovering after a bad reset or rebase' },
      {
        type: 'code',
        lang: 'bash',
        code: `git reflog
# 3f2a1c9 HEAD@{0}: reset: moving to HEAD~3
# 9b7e4d2 HEAD@{1}: commit: Add payment retry
# ...

git branch rescue 9b7e4d2     # safest: keep it on a new branch and inspect
# or
git reset --hard HEAD@{1}     # move the current branch back to before the reset`,
      },
      { type: 'heading3', text: 'Recovering a deleted branch' },
      {
        type: 'code',
        lang: 'bash',
        code: `git branch -D feature/search   # Deleted branch feature/search (was 4c1d2e7).
git branch feature/search 4c1d2e7   # the hash is printed on delete

# Hash scrolled away? Search the reflog for the last checkout of that branch
git reflog | grep feature/search`,
      },
      { type: 'heading3', text: 'Why it works' },
      {
        type: 'paragraph',
        text: 'Branches are just pointers to commits. Deleting a branch or resetting it moves or removes the pointer, but the commit objects stay in the repository until garbage collection removes unreachable objects that are also past their reflog expiry. The reflog keeps them reachable for a while.',
      },
      {
        type: 'bullets',
        items: [
          "The reflog is **local to your clone**. A colleague cannot recover your lost work from their reflog, but if you pushed the commits, the remote or someone's clone may still have them.",
          'A dropped stash can sometimes be found with `git fsck --unreachable | grep commit`, since stashes are commits too.',
          "Uncommitted changes in the working tree that were never stashed are not in Git at all. Your editor's local history is the last hope.",
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: before a risky rebase, say you would create a backup branch (`git branch backup`). It costs nothing and makes recovery trivial.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What does `HEAD@{2}` mean compared with `HEAD~2`?',
          'When does Git actually delete unreachable commits?',
        ],
      },
    ],
  },

  'git-clean-history-before-pr': {
    summary:
      'Use interactive rebase (`git rebase -i main`) to squash "fix typo" commits into the commits they fix, reorder, reword messages and split or drop commits, so each commit is one logical, working change. `git commit --fixup=<sha>` plus `git rebase -i --autosquash` makes this nearly automatic. Do it only on your own branch, then push with `--force-with-lease`. If your team squash-merges every pull request, the individual commits matter less, but a clean series still makes review easier.',
    sources: [{ label: 'Git docs: git-rebase', url: 'https://git-scm.com/docs/git-rebase' }],
    details: [
      { type: 'heading3', text: 'Interactive rebase' },
      {
        type: 'code',
        lang: 'bash',
        code: `git rebase -i main
# Your editor opens with one line per commit, oldest first:
pick 1a2b3c4 Add order export endpoint
pick 5d6e7f8 Fix lint
pick 9a8b7c6 Add CSV formatting
pick 3e4f5a6 Address review comments

# Edit the verbs, save, close:
pick   1a2b3c4 Add order export endpoint
fixup  5d6e7f8 Fix lint                 # melt into the previous commit, drop its message
pick   9a8b7c6 Add CSV formatting
squash 3e4f5a6 Address review comments  # melt in, combine messages`,
      },
      {
        type: 'bullets',
        items: [
          '`reword`: change a message. `edit`: stop to amend or split a commit. `drop`: remove it.',
          'Reordering lines reorders commits (it may cause conflicts if they touch the same code).',
        ],
      },
      { type: 'heading3', text: 'Fixup commits during review' },
      {
        type: 'code',
        lang: 'bash',
        code: `# Reviewer asked for a change to the export endpoint commit
git add src/orders/export.controller.ts
git commit --fixup=1a2b3c4

# Before merging, fold every fixup into its target automatically
git rebase -i --autosquash main
git push --force-with-lease`,
      },
      {
        type: 'paragraph',
        text: 'Many teams push fixups as separate commits while review is in progress (so reviewers can see what changed since their last look), then autosquash right before merging.',
      },
      { type: 'heading3', text: 'What a good commit series looks like' },
      {
        type: 'bullets',
        items: [
          'Each commit builds and passes tests, so `git bisect` and `git revert` work on it.',
          'One logical change per commit: a refactor commit, then the feature commit that relies on it.',
          'Messages explain **why**, not just what.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: rewriting a branch a colleague is also committing to. Agree first, or use fixups and leave the squashing to merge time.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Squash merge vs rebase merge vs merge commit in a pull request: which would you pick for the team, and why?',
          'How do you split one large commit into two?',
        ],
      },
    ],
  },

  'git-branching-strategies': {
    summary:
      "**Git Flow** uses long-lived `develop` and `main` branches plus feature, release and hotfix branches; it suits software shipped in versioned releases. **GitHub Flow** has one `main` that is always deployable, with short feature branches merged by pull request. **Trunk-based development** pushes this further: everyone integrates into trunk at least daily, hiding unfinished work behind feature flags. For a web team with CI/CD, trunk-based or GitHub Flow is the usual choice; Git Flow's long-lived branches cause big merges and slow feedback.",
    sources: [
      { label: 'Trunk Based Development', url: 'https://trunkbaseddevelopment.com/' },
      {
        label: 'Pro Git: Branching Workflows',
        url: 'https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows',
      },
    ],
    details: [
      { type: 'heading3', text: 'Comparison' },
      {
        type: 'bullets',
        items: [
          '**Git Flow:** `main` holds released versions, `develop` integrates features, `release/*` stabilises a version, `hotfix/*` patches production. Good for mobile apps, libraries, on-premise software with several supported versions. Costs: merge overhead, features wait for a release, `develop` and `main` drift.',
          '**GitHub Flow:** branch from `main`, open a pull request, review, CI, merge, deploy. Simple and fits continuous delivery of one web app. Works best when branches live hours or a few days.',
          '**Trunk-based:** very short branches (or direct commits for small teams), integrate at least daily, `main` always releasable. Incomplete features ship dark behind flags. Needs strong automated tests and fast CI.',
          '**Release branches** can be added to any of these when you must patch an older version: cut `release/2.4` from `main`, cherry-pick fixes into it.',
        ],
      },
      { type: 'heading3', text: 'Feature flags make short branches possible' },
      {
        type: 'code',
        lang: 'typescript',
        code: `// Merged to main on day 1, invisible until the flag is turned on
if (flags.isEnabled('new-checkout', { userId })) {
  return renderNewCheckout(cart);
}
return renderCheckout(cart);`,
      },
      {
        type: 'paragraph',
        text: 'Flags decouple **deploying** code from **releasing** a feature. They also let you roll out gradually and switch off a bad feature without a redeploy. The cost is clean-up: every flag needs an owner and a removal date, or the code fills with dead branches.',
      },
      { type: 'heading3', text: 'How to choose' },
      {
        type: 'bullets',
        items: [
          'Deploy several times a day with good test coverage: trunk-based or GitHub Flow.',
          'Ship versioned releases that customers install and you support in parallel: Git Flow or trunk plus release branches.',
          'Whatever the model, the main risk is long-lived branches. Measure how long branches live and how big merges get.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: describe the strategy your current team uses, why, and one problem it caused and how you handled it. A real trade-off beats reciting diagrams.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'How do you ship a half-built feature without a long-lived branch?',
          'How do you deliver a hotfix to production while `main` contains unreleased work?',
          'What problems do long-lived feature branches cause?',
        ],
      },
    ],
  },

  'git-stash-and-cherry-pick': {
    summary:
      '`git stash` saves uncommitted changes and cleans your working tree, so you can switch branches (for example to fix an urgent bug) and come back later with `git stash pop`. `git cherry-pick <sha>` copies one commit from another branch onto the current one, typically to backport a fix to a release branch. Both are handy, but cherry-picks create duplicate commits with different hashes, so they should be the exception, not the way features move between branches.',
    sources: [
      { label: 'Git docs: git-stash', url: 'https://git-scm.com/docs/git-stash' },
      { label: 'Git docs: git-cherry-pick', url: 'https://git-scm.com/docs/git-cherry-pick' },
    ],
    details: [
      { type: 'heading3', text: 'Stash' },
      {
        type: 'code',
        lang: 'bash',
        code: `git stash push -u -m "wip: search filters"   # -u includes untracked files
git switch main && git switch -c hotfix/login
# ...fix, commit, push...
git switch feature/search
git stash list            # stash@{0}: On feature/search: wip: search filters
git stash pop             # re-apply and remove from the stash list
# git stash apply         # re-apply but keep it in the list`,
      },
      {
        type: 'bullets',
        items: [
          'Untracked files are **not** stashed unless you pass `-u`.',
          'If `pop` hits a conflict, the stash is kept; resolve, then `git stash drop`.',
          'Stashes are easy to forget. For anything longer than a quick switch, a WIP commit on your branch (amended later) is safer. `git worktree add` is another option: a second checkout of the repository in another folder.',
        ],
      },
      { type: 'heading3', text: 'Cherry-pick' },
      {
        type: 'code',
        lang: 'bash',
        code: `# A fix landed on main; release/2.4 needs it too
git switch release/2.4
git cherry-pick -x 7c9d1e2   # -x records "(cherry picked from commit 7c9d1e2)"
git push`,
      },
      {
        type: 'bullets',
        items: [
          'Good uses: backporting a fix to a release branch, rescuing one commit from an abandoned branch.',
          'Bad use: moving whole features between branches by picking commits one by one. Merge or rebase instead.',
          'The picked commit is a new commit. When the branches are later merged, Git usually notices the identical change, but conflicts are possible if the code was modified in between.',
        ],
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'How would you get a hotfix into both `main` and a release branch?',
          'What does `git worktree` give you that `stash` does not?',
        ],
      },
    ],
  },

  'git-fetch-vs-pull': {
    summary:
      '`git fetch` downloads new commits and updates remote-tracking branches (like `origin/main`) without touching your branches or files, so it is always safe. `git pull` is fetch followed by integrating the upstream branch into your current branch, by merge by default or by rebase if configured. Fetching first lets you see what changed (`git log HEAD..origin/main`) before deciding how to integrate.',
    sources: [
      { label: 'Git docs: git-fetch', url: 'https://git-scm.com/docs/git-fetch' },
      { label: 'Git docs: git-pull', url: 'https://git-scm.com/docs/git-pull' },
    ],
    details: [
      {
        type: 'code',
        lang: 'bash',
        code: `git fetch origin
git log --oneline HEAD..origin/main   # commits on the remote you do not have yet
git diff HEAD...origin/main           # what they change

git pull                 # fetch + merge origin/main into your branch
git pull --rebase        # fetch + replay your local commits on top
git pull --ff-only       # only fast-forward; refuse if histories diverged`,
      },
      { type: 'heading3', text: 'Why teams configure pull' },
      {
        type: 'paragraph',
        text: 'With the default merge behaviour, pulling while you have local commits creates "Merge branch \'main\' of origin" commits that clutter history. Common settings:',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `git config --global pull.rebase true   # rebase local commits on pull
# or
git config --global pull.ff only       # never create merge commits on pull`,
      },
      {
        type: 'bullets',
        items: [
          "`origin/main` is your local copy of the remote's branch, updated only by fetch (or pull). It can be out of date.",
          '`git fetch --prune` also removes remote-tracking branches deleted on the server.',
          'Pull fails safely if it would overwrite uncommitted changes in files it needs to update; commit or stash first.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: the short answer is "pull = fetch + merge". The strong answer adds that you configure `pull.rebase` or `pull.ff only` to avoid accidental merge commits.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is the difference between `main` and `origin/main`?',
          'What do two dots (`A..B`) and three dots (`A...B`) mean in `git log` and `git diff`?',
        ],
      },
    ],
  },

  'git-force-push-safely': {
    summary:
      "After rebasing or amending a branch you already pushed, a normal push is rejected because the histories diverged. `git push --force` overwrites the remote branch unconditionally and can delete commits a teammate pushed meanwhile. `git push --force-with-lease` only overwrites if the remote is still where you last saw it, so it refuses instead of destroying someone else's work. Force-push only to your own branches, and protect `main` so nobody can force-push there.",
    sources: [{ label: 'Git docs: git-push', url: 'https://git-scm.com/docs/git-push' }],
    details: [
      {
        type: 'code',
        lang: 'bash',
        code: `git rebase main
git push
# ! [rejected]  feature/search -> feature/search (non-fast-forward)

git push --force-with-lease
# succeeds only if origin/feature/search still points where your last fetch saw it`,
      },
      { type: 'heading3', text: 'How the lease works' },
      {
        type: 'paragraph',
        text: 'Git compares the remote branch with your remote-tracking branch (`origin/feature/search`). If a colleague pushed after your last fetch, they differ and the push is refused. One catch: if you run `git fetch` (or an IDE fetches in the background) without looking at the new commits, the lease is updated and the check passes anyway. `--force-if-includes`, used together with `--force-with-lease`, closes that gap by also requiring that the remote commits are part of your local history.',
      },
      { type: 'heading3', text: 'Team rules' },
      {
        type: 'bullets',
        items: [
          'Never force-push shared branches (`main`, `develop`, release branches). Enforce it with branch protection on the Git host.',
          'Force-pushing your own pull request branch after a rebase is normal; tell co-authors before you do it.',
          "If you overwrote someone's commits, their clone or your reflog still has them: push them back from there.",
        ],
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Why is a push rejected as "non-fast-forward"?',
          'A teammate force-pushed `main` and your commits vanished. How do you recover?',
        ],
      },
    ],
  },

  'git-good-commit-messages': {
    summary:
      'A good commit is one logical change that builds and passes tests. Its message has a short imperative subject (about 50 characters, e.g. "Add retry to payment webhook"), a blank line, then a body that explains **why** the change was needed and anything non-obvious, since the diff already shows what changed. Many teams use Conventional Commits (`feat:`, `fix:`, `refactor:`) so tools can generate changelogs and version numbers.',
    sources: [
      {
        label: 'Conventional Commits 1.0.0',
        url: 'https://www.conventionalcommits.org/en/v1.0.0/',
      },
    ],
    details: [
      {
        type: 'code',
        lang: 'text',
        code: `fix(payments): retry webhook delivery on 5xx responses

The provider returns 503 during its maintenance windows and we dropped
those events, leaving orders stuck in PENDING. Retry up to 5 times with
exponential backoff; the handler is idempotent on event id.

Closes #482`,
      },
      { type: 'heading3', text: 'Conventional Commits' },
      {
        type: 'bullets',
        items: [
          'Format: `type(scope): description`. Common types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `build`, `ci`, `chore`.',
          'A `!` after the type (`feat!:`) or a `BREAKING CHANGE:` footer marks a breaking change.',
          'Tools such as commitlint enforce the format in a commit hook; release tools map `feat` to a minor version, `fix` to a patch and breaking changes to a major.',
        ],
      },
      { type: 'heading3', text: 'Why it matters' },
      {
        type: 'bullets',
        items: [
          '`git blame` leads you to the commit; only its message tells you why the line is the way it is.',
          'Small, focused commits make `git revert` and `git bisect` precise.',
          'Reviewers can read a pull request commit by commit.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: messages like "fix", "updates" or "wip" on commits that land in `main`. Six months later nobody, including you, knows why the change was made.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Should the ticket number go in the commit message, the branch name or the pull request?',
          'If you squash-merge, which message matters: the commits or the pull request title and description?',
        ],
      },
    ],
  },

  'git-bisect-find-regression': {
    summary:
      '`git bisect` binary-searches history for the commit that introduced a bug. You mark one commit bad (usually `HEAD`) and one known good (say last release tag); Git checks out the middle, you test and mark it, and it halves the range each time, so 1,000 commits take about 10 steps. With `git bisect run <script>` it runs a test at each step and finds the culprit automatically.',
    sources: [{ label: 'Git docs: git-bisect', url: 'https://git-scm.com/docs/git-bisect' }],
    details: [
      { type: 'heading3', text: 'Manual bisect' },
      {
        type: 'code',
        lang: 'bash',
        code: `git bisect start
git bisect bad                # current commit has the bug
git bisect good v2.3.0        # this release did not
# Git checks out a commit halfway. Test it, then:
git bisect good               # or: git bisect bad
# ...repeat until Git prints "<sha> is the first bad commit"
git bisect reset              # return to where you started`,
      },
      { type: 'heading3', text: 'Automated bisect' },
      {
        type: 'code',
        lang: 'bash',
        code: `# Write a test that fails with the bug, keep it outside the repo or untracked
git bisect start HEAD v2.3.0
git bisect run npx vitest run src/cart/cart-total.spec.ts
# Exit code 0 = good, 1-127 = bad, 125 = skip this commit (e.g. it does not build)`,
      },
      { type: 'heading3', text: 'Making it work well' },
      {
        type: 'bullets',
        items: [
          'Bisect is only as precise as your commits. Small commits that each build make the result point at a few lines; one giant squash points at a whole feature.',
          'If a commit cannot be tested (broken build), `git bisect skip` it.',
          'Dependencies change across history: reinstall (`npm ci`) in the test script if `package-lock.json` changed.',
          'Once found, read the commit and its pull request to understand the intent before fixing; then add the failing test to the suite.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: bisect is a strong answer to "a feature worked last month and is broken now, nobody knows why". It shows systematic debugging rather than guessing.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What do you do if the bug is intermittent?',
          'How many steps does bisect need for 4,000 commits? (about 12, since 2^12 = 4,096)',
        ],
      },
    ],
  },

  'git-remove-committed-secret': {
    summary:
      'Treat the secret as compromised the moment it is pushed: **revoke and rotate it first**, because removing it from Git does not remove it from clones, forks, CI logs or caches. Then check access logs for misuse. Removing it from history (with `git filter-repo` or BFG, then a coordinated force-push) is a secondary clean-up step. Finally, prevent a repeat: secrets in environment variables or a secret manager, `.env` in `.gitignore`, and secret scanning in pre-commit hooks and on the Git host.',
    sources: [
      {
        label: 'GitHub docs: Removing sensitive data from a repository',
        url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository',
      },
      {
        label: 'OWASP: Secrets Management Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'In order' },
      {
        type: 'numbered',
        items: [
          '**Rotate:** revoke the key in the provider (AWS, Stripe, database) and issue a new one. Deploy the new value through your secret store.',
          "**Investigate:** check the provider's audit logs for use of the old key since it was pushed. Bots scan public repositories for keys within minutes.",
          '**Tell people:** follow your security incident process; this is not something to quietly fix alone.',
          '**Clean history (if needed):** rewrite history to remove the file or string, force-push, and have everyone re-clone. Ask the host to purge cached views and pull request references if the repository is shared.',
          '**Prevent:** add scanning so it cannot happen again.',
        ],
      },
      { type: 'heading3', text: 'Removing it from history' },
      {
        type: 'code',
        lang: 'bash',
        code: `# Not pushed yet and only in the last commit: just amend
git rm --cached .env && echo ".env" >> .gitignore
git commit --amend

# Pushed, or deeper in history: rewrite with git filter-repo (a separate tool)
git filter-repo --invert-paths --path .env
git filter-repo --replace-text expressions.txt   # replace a leaked string everywhere
git push --force --all && git push --force --tags`,
      },
      {
        type: 'paragraph',
        text: 'A new commit that deletes the file is **not** enough: the secret is still in the earlier commit and visible to anyone with the history.',
      },
      { type: 'heading3', text: 'Prevention' },
      {
        type: 'bullets',
        items: [
          'Load secrets from environment variables or a secret manager (AWS Secrets Manager, Vault); commit a `.env.example` with placeholders.',
          'Run a secret scanner (for example gitleaks) in a pre-commit hook and in CI.',
          "Enable the Git host's secret scanning and push protection, which block pushes containing known key formats.",
          'Use short-lived credentials (IAM roles, OIDC from CI) so a leaked value expires quickly.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: rewriting history and force-pushing, but not rotating the key. Forks, clones and caches still have it; the leak is permanent once pushed.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Why is rotation more important than removing the commit?',
          'How do CI pipelines authenticate to AWS without storing long-lived keys?',
        ],
      },
    ],
  },

  'git-how-git-stores-data': {
    summary:
      'Git is a content-addressed store of four object types: **blobs** (file contents), **trees** (directories: names pointing to blobs and subtrees), **commits** (a tree snapshot, parent commits, author and message) and **annotated tags**. Each object is named by the hash of its content. A **branch** is just a file containing a commit hash, `HEAD` points to the current branch, and the **index** (staging area) is the tree being prepared for the next commit. Commits store full snapshots, not diffs; packfiles compress them with deltas on disk.',
    sources: [
      {
        label: 'Pro Git: Git Objects',
        url: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects',
      },
    ],
    details: [
      {
        type: 'code',
        lang: 'bash',
        code: `git cat-file -p HEAD
# tree 8f3a...
# parent 1c2d...
# author Asha <asha@example.com> 1765500000 +0530
#
# Add order export endpoint

git cat-file -p 8f3a          # the tree: one line per file or folder
# 100644 blob 5e6f...  package.json
# 040000 tree 9a8b...  src

cat .git/HEAD                 # ref: refs/heads/main
cat .git/refs/heads/main      # 3f2a1c9...  (may live in .git/packed-refs instead)`,
      },
      { type: 'heading3', text: 'What follows from this design' },
      {
        type: 'bullets',
        items: [
          '**Branches are cheap:** creating one writes a small file with a hash. Nothing is copied.',
          '**History is tamper-evident:** a commit\'s hash covers its tree and its parents, so changing any old commit changes every hash after it. That is why rebase and amend produce "new" commits.',
          '**Identical content is stored once:** the same file in 100 commits is one blob.',
          '**Snapshots, not diffs:** `git diff` and `git log -p` compute differences on demand. On disk, `git gc` packs objects and stores similar ones as deltas to save space.',
          '**A detached HEAD** means `HEAD` holds a commit hash directly instead of a branch name; new commits there are not on any branch until you create one.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Git has historically used SHA-1 for object names and now also supports SHA-256 repositories. For everyday work, the hash function does not change how you use it.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: tie the internals to practical behaviour: why branching is instant, why rebased commits get new hashes, and why "deleted" commits can still be recovered from the reflog.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is the difference between the working tree, the index and `HEAD`?',
          'What is a detached HEAD, and how do you keep commits made there?',
          'Why does a monorepo with large binary files get slow, and what is Git LFS?',
        ],
      },
    ],
  },
};
