# Agents in EdgeTodo

<!-- Every step below was checked against the vendor's own docs on 2026-11-16. The app's "Setup guide" links open
     #claude, #codex and #copilot on this page, so keep those anchors when editing. -->

*Steps checked against each vendor's documentation on November 16, 2026.*

An agent is an AI that works on a GitHub issue for you: it reads the issue, writes the code on a new branch and prepares a
pull request. EdgeTodo hands it the task: you write down an idea, pick an agent, and the agent starts in the cloud
while you get on with your day. When the pull request is ready, EdgeTodo shows it on the task and tells you.

EdgeTodo only *starts* the agent. The agent itself has to be set up on your repository once, which is what this page
walks you through.

- [How handing a task over works](#how-it-works)
- [Which agent should I use?](#which-agent)
- [Claude](#claude)
- [Codex](#codex)
- [Copilot](#copilot)
- [Your own agent](#custom)
- [Screenshots, images and files](#images)
- [Add tasks from an AI chat](#from-chat)
- [What you'll see in EdgeTodo](#status)
- [When an agent doesn't respond](#troubleshooting)

<a id="how-it-works"></a>
## How handing a task over works

You need a tab linked to a GitHub repository (right-click the tab → **Link GitHub Repo…**). Then, once per agent:

1. Set the agent up on the repository: follow its section below.
2. In EdgeTodo, open **Settings → Agents** and switch the agent on. Agents start off, so the menu only lists the ones
   you actually use.

Then, for every task:

1. Point at the task and click **⋯** at the end of the buttons above it (or right-click the row beside or under its title; the title text has its own text menu), then choose **Assign To**. Under **Agents**, pick the agent.
2. Edit the prompt: what you want done, in a sentence or two. The task's title and notes are already in the issue, so
   the prompt only needs what they don't say.
3. Pick the **base branch** if the work shouldn't start from the default branch.
4. Press **Send**.

If the task isn't a GitHub issue yet, EdgeTodo creates the issue first. The task turns In Progress, and a chip under it
shows the agent and how it's doing (see [What you'll see](#status)).

### Writing a good prompt

The issue is the agent's brief, so the clearer the task, the better the result. Prompts that work well:

- `Please implement this issue and open a pull request.` (the default: fine when the issue says it all)
- `Fix the crash described above. Add a test that reproduces it first.`
- `Add a "Clear completed" button to the settings screen. Keep the style of the other buttons.`
- `Investigate why sync is slow with 500 tasks. Don't change code yet: reply with what you find.`

Say what "done" looks like, name files or areas if you know them, and say what to leave alone.

<a id="images"></a>
## Screenshots, images and files

A screenshot often says more than a paragraph, especially for a UI bug. Add images to a task first: take a screenshot
with **⌃⇧⌘4** (it's copied), then choose **Paste Image** in the task's ⋯ menu, or drop image files on the task.

Images stay on your Mac until you choose to put them on GitHub. In a tab linked to a repository there are two ways:

- **Upload to GitHub**, a checkbox under a task's images, uploads that task's images.
- **Upload images automatically**, in the tab's GitHub settings (the link button in the tab bar), uploads every image you
  add to a task with an issue, until you turn it off. Images the tab already had stay on your Mac; check **Upload to
  GitHub** on a task to upload those.

Either way, EdgeTodo adds the images to a branch named `edgetodo-attachments` in the repository (created the first
time, with a short README; it shares no history with your code, so it never ends up in a pull request) and shows them at
the end of the issue's description. EdgeTodo keeps that part of the description itself; edit the rest as usual.

When you hand a task to an agent, the popover offers **Include the images** (on when they're uploaded already, or the
switch or tab setting is on). The comment that starts the agent then also tells it where the files are and how to fetch
them: in a private repository an agent can't load the pictures in the description, but it can fetch the files with its
own access to the repository. If the upload fails, the agent isn't started, so it never works without the screenshot you
meant to give it.

**Who can see them.** Anyone who can see the repository can see the images. In a public repository that's anyone on the
internet, so check the screenshot for anything private first. EdgeTodo says so next to each switch.

**Removing them.** Removing an uploaded image in EdgeTodo takes it out of the issue's description, but not off the
branch. To remove it from GitHub, delete the file on the `edgetodo-attachments` branch, or delete the whole branch. Like
everything in git, an image may stay in the branch's history and in forks; delete the branch to remove it from GitHub's
file views.

**When it can't upload.** You need permission to push to the repository, since the images go on a branch. Without it
EdgeTodo says so and the images stay on your Mac. A repository with no commits yet can't get the branch either. A failed
upload shows under the task's images, and EdgeTodo tries again a few minutes later.

**Logs and other files.** Drop any file on a task (or use **Add Image or File…** in its ⋯ menu): a log, a crash report,
an export, up to 25 MB each. Click it to see its name, size and, for a text file, its beginning. Files never upload by
themselves, not even in a tab that uploads images automatically: logs often hold passwords, tokens, email addresses or
your user name. Under the task's files, **Upload to GitHub** uploads them when you click it, and they're linked by name
at the end of the issue's description. When you hand the task to an agent, **Include the files** is off until you turn
it on, and the comment tells the agent which file is which and how to fetch it. A folder has to be compressed first.

<a id="which-agent"></a>
## Which agent should I use?

Use the one you already pay for. Each needs its own account. Claude and Copilot take tasks from EdgeTodo in the way
their makers document; for Codex, EdgeTodo uses an `@codex` comment on the issue, which OpenAI doesn't document (see
[Codex](#codex)).

| | Claude | Codex | Copilot |
|---|---|---|---|
| You need | A Claude subscription or a Claude API key | A ChatGPT plan with Codex | A paid GitHub Copilot plan |
| Runs on | GitHub Actions in your repo | OpenAI's cloud | GitHub's cloud |
| Pull request | You review it and create it (EdgeTodo's **Review** and **Create** buttons, or Claude's **Create PR** link) | See [Codex](#codex) | Opened by Copilot |
| EdgeTodo starts it by | Posting an `@claude` comment on the issue | Posting an `@codex` comment on the issue (not documented by OpenAI) | Assigning the issue to Copilot |
| Code review | `@claude review` (Code Review, Team and Enterprise) or a review workflow | `@codex review` on the pull request | Request Copilot as a reviewer |
| Setup | One command, or three steps by hand | Connect GitHub in Codex | Usually nothing on a personal plan; an admin turns it on in an organization |

<a id="claude"></a>
## Claude

Claude runs as a GitHub Actions workflow in your repository. When a comment mentions `@claude`, the workflow starts
Claude Code, which replies on the issue, does the work on a branch and links a pull request for you to create.

### Set it up

You need admin access to the repository, and either a Claude subscription (Pro, Max, Ultra, Team or Enterprise) or an API key
from the [Claude Console](https://platform.claude.com). Runs use your GitHub Actions minutes, plus your subscription or
API usage.

**From EdgeTodo:** open **Settings → Agents** and click **Set up…** under Claude. Pick the repository and follow the
steps: EdgeTodo opens the GitHub pages you need, opens a pull request that adds the workflow (or, if your sign-in may
not add workflows, GitHub's new-file page with it filled in), ticks each step it can see is done, and ends with a test.

**The quick way in Terminal**, if you have [Claude Code](https://code.claude.com) and the [GitHub CLI](https://cli.github.com)
(`gh auth login`):

1. In Terminal, go to your repository's folder and run `claude`.
2. Type `/install-github-app` and follow the prompts. It installs the Claude GitHub app, saves your key or subscription
   token as a repository secret, and opens a pull request with the workflow.
3. Merge that pull request.

**By hand**, without Claude Code:

1. Install the [Claude GitHub app](https://github.com/apps/claude) on the repository.
2. Add a repository secret (repository → Settings → Secrets and variables → Actions → New repository secret):
   - `ANTHROPIC_API_KEY` with an API key, or
   - `CLAUDE_CODE_OAUTH_TOKEN` with a subscription token, made by running `claude setup-token`.
3. Copy [`examples/claude.yml`](https://github.com/anthropics/claude-code-action/blob/main/examples/claude.yml) into
   your repository as `.github/workflows/claude.yml`. If you used the subscription token, change its
   `anthropic_api_key` line to `claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}`.

Official guide: [Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions).

**Check it works:** in **Settings → Agents → Set up…**, press **Run the test**. EdgeTodo opens an issue named
*EdgeTodo agent check*, asks Claude to reply "OK" and change nothing, and closes the issue as soon as Claude shows signs of
life (usually within a minute) or after 10 minutes. The issue never shows up as a task. Every agent has the test,
your own ones too (**Test…** next to them).

<a id="mac-apps"></a>
### Mac and iPhone apps: run Claude on a Mac

The workflow runs on a Linux machine by default (`runs-on: ubuntu-latest`). That's fine for most projects, but a Mac or
iPhone app (AppKit, SwiftUI, UIKit, Xcode projects) can't be built there, so Claude would write code it can't build or
test. Run the job on a Mac instead, in one of two ways.

**GitHub's Mac machines.** In `.github/workflows/claude.yml`, change `runs-on: ubuntu-latest` to
`runs-on: macos-latest`. Nothing else to set up. In a private repository, Mac minutes cost more: GitHub lists
$0.062 a minute against $0.006 for Linux, taken from your plan's monthly allowance ($12 on GitHub Free, $18 on Pro),
which comes to about 190 Mac minutes a month on Free. In a public repository they're free. See
[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions).

**Your own Mac** (a *self-hosted runner*). A Mac you leave on, like a Mac mini, runs the jobs instead of GitHub. It
builds with your own Xcode, and GitHub doesn't charge for self-hosted runners.

1. On GitHub, open the repository's **Settings → Actions → Runners** and click **New self-hosted runner**. Choose
   **macOS** and your Mac's architecture.
2. On the Mac, run the commands GitHub shows, in order. They download the runner and connect it to the repository.
3. To start it with the Mac, run `./svc.sh install` and then `./svc.sh start` in the runner's folder.
4. In `claude.yml`, change `runs-on: ubuntu-latest` to `runs-on: self-hosted`.

See [Add self-hosted runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners).

- The Mac must be on and awake. While it's off, tasks wait in the queue and start when it's back.
- Claude runs commands on that Mac. Give the runner its own macOS user account, away from your own files and
  logins.
- **Only use it with a private repository.** GitHub warns that in a public repository, pull requests from forks can
  run code on your Mac.

Either way, the hand-over doesn't change: you assign the task in EdgeTodo, and the work runs on
the Mac you chose.

### Give it a task from EdgeTodo

Assign To → **Claude**. EdgeTodo posts your prompt on the issue as a comment starting with `@claude`, for example:

> @claude Please implement this issue and open a pull request.

If you picked a base branch, the comment ends with a line asking Claude to branch from it and target the pull request
at it. Claude replies with a comment that it keeps updating while it works.

**Claude doesn't open the pull request itself.** When it's done, its comment links the branch it pushed and a
**Create PR ➔** link. EdgeTodo finds that link, turns the chip to **Claude · PR ready** and sends you a
notification. You have two ways on:

- **Review**: click the chip (or the notification, or **⋯** → **Review Pull Request…**) to open
  GitHub's prefilled page, check the changes and create the pull request there.
- **Create**: press the **Create** button next to the chip (or **⋯** → **Create Pull Request**) and
  EdgeTodo opens the pull request for you, with the title and description Claude prepared plus a `Refs #N` line so it
  is linked to the issue. The chip shows **Claude · PR #12** right away.

Add a `CLAUDE.md` file to your repository with your code style and rules: Claude reads it on every run.

### Ask for a code review

- **On a pull request**, comment `@claude review this pull request`. The workflow above answers mentions on pull
  requests too.
- **Automatically on every pull request**: choose the review workflow when you run `/install-github-app` (it adds
  `claude-code-review.yml`).
- **Claude Code Review** (Team and Enterprise plans): an owner turns it on once
  ([setup](https://code.claude.com/docs/en/code-review-setup)), then reviews run as each repository is set, or when
  someone comments `@claude review` on a pull request. See [Code Review](https://code.claude.com/docs/en/code-review).

### If Claude doesn't respond

- The workflow must be on the default branch (merged), and Actions must be enabled for the repository. EdgeTodo warns
  you in Settings → Agents and in the prompt when it can't find a Claude workflow in the repository.
- The secret must be set, with the exact name the workflow uses.
- The person who posts the comment needs write access to the repository. EdgeTodo posts as you.
- The comment must contain `@claude` as a word on its own.
- Open the repository's **Actions** tab: a failed "Claude Code" run shows the error.
- **Claude · no changes** means Claude did answer but ended without a branch: click the chip to read why. A common reason is a
  task that needs changes under `.github/workflows/`, which the Claude GitHub app can't push.

<a id="codex"></a>
## Codex

Codex is OpenAI's coding agent. It runs in OpenAI's cloud on repositories you connect from ChatGPT.

> **Note:** OpenAI documents `@codex` comments on **pull requests** (`@codex review`). EdgeTodo posts `@codex` on the
> **issue**, which OpenAI's documentation doesn't cover. If Codex doesn't answer on your repository, EdgeTodo shows
> *no response* after 10 minutes. Code review on pull requests is the documented way to use Codex on GitHub.

### Set it up

You need a ChatGPT plan that includes Codex.

1. In ChatGPT (the desktop app or chatgpt.com), start a chat and choose **Work in › Cloud**.
2. Choose **Select environment › Create environment**, connect GitHub if it asks, pick the repository and publish the
   environment. On the web the environments are also under [Settings › Codex Cloud](https://chatgpt.com/settings/codex-cloud).
3. For code review: open [Codex code review settings](https://chatgpt.com/settings/code-review), choose the repository
   and turn on code review.

Official guides: [Codex cloud](https://learn.chatgpt.com/docs/cloud) and [Codex in GitHub](https://learn.chatgpt.com/docs/third-party/github).

### Give it a task from EdgeTodo

Assign To → **Codex**. EdgeTodo posts your prompt on the issue as a comment starting with `@codex`, for example:

> @codex Please implement this issue and open a pull request.

If Codex picks it up, the chip turns to *working* once it reacts or replies on the issue (or to *needs setup* if the reply
says the repository has no cloud environment yet), and to the pull request once
one mentions the issue.

Add an `AGENTS.md` file to your repository with how to build and test it and your rules: Codex reads it.

### Ask for a code review

- On a pull request, comment `@codex review`. Codex reacts with 👀 and posts a GitHub review. Add a focus if you like:
  `@codex review for issues in the database migration`.
- To review every pull request without a comment, turn on **Automatic review** in
  [Codex settings](https://chatgpt.com/settings/code-review).
- Put review rules in a `## Code Review Rules` section of `AGENTS.md`.

### If Codex doesn't respond

- **Codex · needs setup**: Codex answered that it can't work here yet. Click the chip: it opens the link in Codex's reply,
  usually the page to create the cloud environment for the repository (step 2 under [Set it up](#codex)). Then assign the
  task again.
- Check the repository is connected in Codex and has a cloud environment.
- Check code review is turned on for the repository (for `@codex review`).
- Use the exact trigger: `@codex review` for reviews.
- If issue hand-offs never get an answer, use Codex from ChatGPT for the task and `@codex review` on its pull request.

<a id="copilot"></a>
## Copilot

GitHub's own agent (Copilot cloud agent). It works in GitHub's cloud, opens a pull request and asks you to review it.

### Set it up

You need a paid GitHub Copilot plan.

- **Personal account:** usually nothing more to do. If Copilot appears under **Assignees** on the repository's issues,
  it's ready. EdgeTodo checks this for you: if Copilot can't be assigned in the repository, it's greyed out in the
  Assign To menu.
- **Organization (Copilot Business or Enterprise):** an organization owner or enterprise admin must allow Copilot in the
  cloud in the Copilot policies, and the repository must not be excluded. Ask your admin if Copilot is greyed out.

Official guide: [Using Copilot on GitHub](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github).

**Check it works:** in **Settings → Agents → Set up…**, press **Run the test**. Copilot can't just reply: it always
starts with a draft pull request. So the test assigns it an issue named *EdgeTodo agent check*, passes once that draft
pull request is there (usually within a minute or two), then closes the pull request, deletes its branch and closes the
issue. GitHub may show Copilot's session as failed, because it was asked to stop. The test uses one Copilot request.

### Give it a task from EdgeTodo

Assign To → **Copilot**. EdgeTodo assigns the issue to Copilot and passes your prompt as its instructions, with the base
branch you picked. That's the same as choosing Copilot under Assignees on GitHub.

- Copilot doesn't read issue comments made after it starts. To change course, comment `@copilot …` on its pull request.
- GitHub doesn't run your workflows on Copilot's pushes until you click **Approve and run workflows** on the pull
  request.
- A session can run for up to 59 minutes.

Add `.github/copilot-instructions.md` to your repository with your rules: Copilot reads it.

### Ask for a code review

On a pull request, under **Reviewers** in the right sidebar, click **Request** next to Copilot. A review usually takes
under a minute. Repository or organization settings can make Copilot review every pull request. See
[Copilot code review](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review).

### If Copilot doesn't respond

- Greyed out in EdgeTodo, or "isn't enabled" when you send: Copilot can't be assigned in this repository. Check your
  plan, or ask your admin to allow it.
- Branch protection or rulesets can stop Copilot from pushing or opening pull requests.
- You need write access to the repository.

<a id="custom"></a>
## Your own agent

Any bot that reacts to GitHub issues can be an EdgeTodo agent: Gemini, a self-hosted agent, or a workflow you wrote. In
**Settings → Agents**, add one with a name and how it starts:

- **Mention**: posts your prompt as a comment, such as `@gemini please fix this`.
- **Label**: adds a label to the issue, such as `run-agent`. EdgeTodo creates the label if the repository doesn't have it.
- **Assignee**: assigns the issue to a login, such as `my-bot`.

### Example: a workflow started by a label

This workflow runs whenever the `run-agent` label is added to an issue. Replace the last step with your agent.

```yaml
# .github/workflows/run-agent.yml
name: Run agent
on:
  issues:
    types: [labeled]
jobs:
  agent:
    if: github.event.label.name == 'run-agent'
    runs-on: ubuntu-latest
    permissions:
      contents: write
      issues: write
      pull-requests: write
    steps:
      - uses: actions/checkout@v4
      - name: Say it started
        run: gh issue comment ${{ github.event.issue.number }} --body "Agent started."
        env:
          GH_TOKEN: ${{ github.token }}
      # - your agent here: read the issue, change the code, open a pull request that says "Fixes #N"
```

Open the pull request with a GitHub App token or a personal access token, not the workflow's own `GITHUB_TOKEN`: GitHub
doesn't record a pull request opened with that token on the issue, so EdgeTodo wouldn't see it.

Then add an agent in EdgeTodo with the **Label** trigger and `run-agent`.

To let EdgeTodo see that your agent picked the task up, have it do something on the issue: a comment, a reaction, or a
pull request that mentions the issue. Without that, EdgeTodo shows *no response* after 10 minutes, even if the agent is
busy.

<a id="from-chat"></a>
## Add tasks from an AI chat

Everything above goes from EdgeTodo to an agent. This goes the other way: while you're chatting with an AI assistant,
you can ask it to put something on your list ("add *review the release notes tomorrow 9am* to my todo"), without
leaving the chat.

EdgeTodo comes with a small tool for assistants (an MCP server) that **Claude Code**, **Claude Desktop** and **Copilot in
VS Code** can use. It can add tasks and list your tab names. It can't read, change or delete tasks, and EdgeTodo takes
at most 10 tasks a minute from it.

**Set it up once.** Open **Settings → Assistants** and press the button for your assistant. It copies what
that assistant needs, with the right path to EdgeTodo:

- **Claude Code:** a command. Paste it in Terminal and press Return.
- **Claude Desktop:** settings. In Claude, open **Settings → Developer → Edit Config**, add the `edgetodo` entry under
  `mcpServers` (or paste it all into an empty file), save, and restart Claude.
- **Copilot in VS Code:** the path. Run **MCP: Add Server** from the Command Palette, choose **Command (stdio)**, paste
  it and name the server `edgetodo`.

Then just ask. The assistant only passes a tab when you name one, and it says what it added.

**What you'll see:** a notification saying which tab the task went to, with **Undo**. Your chat stays in front.

- Without a tab, or with a name that matches no tab (or more than one), the task goes to the tab set under
  **Settings → Assistants → Tasks from links and assistants**: the selected tab, unless you pick one.
- Assistants ask before they use a tool the first time. You can allow EdgeTodo's tools so they stop asking.

**Without the tool:** any assistant that can run commands on your Mac can open the add link itself. Add this to its
instructions (for Claude Code, `~/.claude/CLAUDE.md`):

```
## Adding to my todo list
When I ask you to add something to my todo list, add it to EdgeTodo by running:

open -g "edgetodo://add?text=<text>&tab=<tab>&notes=<notes>"

- Percent-encode each value (a space is %20).
- text is the task. It can end with a time such as "tomorrow 9am", which sets a reminder.
- tab and notes are optional. Leave tab out unless I name one.
- Only do this when I ask, and tell me what you added.
```

<a id="status"></a>
## What you'll see in EdgeTodo

The chip under the task shows the agent and where it stands. Hover over it for more; click it to open the issue, or
the pull request once there is one. EdgeTodo checks every 5 minutes, and when you open the panel after a minute or
more.

| Chip | Meaning |
|---|---|
| **Claude · waiting** | EdgeTodo started the agent and is waiting for a sign of life. |
| **Claude · working** | The agent responded (a reply, a reaction, or Copilot starting) and is working on it. |
| **Claude · PR ready** | The agent finished and left a **Create PR ➔** link on the issue (Claude does this). **Review** (click the chip) opens the prefilled pull request page; **Create** (the button next to it) opens the pull request. |
| **Claude · no response** (orange) | Nothing happened for 10 minutes. The agent may not be set up for this repository; see its section above. |
| **Codex · needs setup** (orange) | The agent itself answered that it isn't set up for this repository (Codex: "create an environment", "connect your account"). Click the chip to open the link in its reply, or this page's section for the agent. |
| **Claude · no changes** (orange) | Claude finished without a branch or a **Create PR ➔** link, or reported "encountered an error". It changed nothing. Click the chip to read its comment, then fix the cause or assign the task again. |
| **Claude · PR #12** | The agent opened a pull request. With [Merge from EdgeTodo](#merge) on, a **Merge…** button sits next to it. |
| **Claude · PR #12 ⚠︎** (orange), **PR #12 ⚠︎** (red, with Review… instead of Merge…) | With Merge from EdgeTodo on, the pull request's [merge risk](#merge-risk) is medium or high. Nothing is added when it is low. **PR ready** takes the same markers, judged by the agent's rating alone. |
| **Claude · merged ✓** (green) | The pull request was merged. |
| **Claude · closed** | The pull request was closed without merging. |

With a base branch other than the default, the chip says so, like **Claude · from release/2.0 · working**.

You get a notification when the pull request is opened, merged or closed, when an agent is ready for you to create
the pull request, and once if the agent didn't respond, needs setup or stopped. A later sign that the agent got going after
all (a branch, a pull request, a **Create PR ➔** link) moves the chip on. Only the agent's own comments count for **needs
setup** and **no changes**, and only for the built-in Claude and Codex; for your own agent any comment reads as *working*. The
dashboard of a linked tab (the button in the bottom bar) lists the tab's agent work under **Agents**.

<a id="merge"></a>
### Merge from EdgeTodo

Off by default. In **Settings → GitHub**, switch on **Merge pull requests from EdgeTodo**. Merging can't easily be
undone: EdgeTodo shows the pull request's checks before you merge, but read the changes on GitHub first (**View on
GitHub** in the popover opens them).

With it on, an open pull request gets a **Merge…** button next to its chip (and **Merge Pull Request…** in the task's **⋯**
and right-click menu). It opens a popover that loads the pull request fresh:

- its title, the lines added and removed, and the number of files changed;
- its checks: passing, failing, running or none;
- whether it can merge. Merge is disabled, with the reason, when the pull request is a draft, has merge conflicts, has
  failing checks, or is blocked by branch protection (a required review or check). Running checks don't stop you; the
  popover just says they are still running.

A draft (Copilot opens them) shows **Mark ready for review**, after which Merge works. The button merges the way the
repository allows, in this order: squash, merge commit, rebase. **Delete branch** (on by default, and remembered) removes
the agent's branch afterwards, but never a fork's branch or the default branch. If GitHub refuses (it can't merge, or the
branch changed), its message shows in the popover and nothing is merged.

When it is merged the chip reads **merged ✓**, and if the pull request didn't close the issue (it didn't say
`Closes #12`), EdgeTodo closes it, so the task ends Done. Approving a pull request isn't part of this.

<a id="merge-risk"></a>
### Merge risk

Some pull requests deserve a closer look than others. With Merge from EdgeTodo on, every agent pull request gets a risk
of **low**, **medium** or **high**: the higher of what the agent says about its own change and what EdgeTodo sees.

| Risk | In EdgeTodo |
|---|---|
| Low | **Merge…** as above. |
| Medium | **Merge… ⚠︎**, and the popover lists the reasons. Merge still works. |
| High | No Merge. The button reads **Review…** and the popover shows the reasons and **Review on GitHub**. To merge anyway, turn on **Allow merging high-risk pull requests** under Settings → GitHub → Pull requests: Merge comes back, and the red warning and its reasons stay. |

**The agent's rating.** The agent ends its final comment, or the pull request description, with one line:

```
Merge risk: medium — touches the reminder scheduling code
```

Case, the kind of dash and markdown around the line (bold, backticks, a list bullet) don't matter. EdgeTodo reads the pull
request description first and the agent's newest comment with a rating next; if both rate it, the higher level counts. A
missing or unreadable rating counts as **medium**, never low.

**What EdgeTodo adds.** These only raise the level, never lower it:

- Size: over 200 changed lines (added plus removed) or over 10 files is at least medium; over 800 lines is high. A
  large change with no test files, and changes whose files can't all be checked (EdgeTodo reads the first 100), say so.
- Failing checks: at least medium.
- Workflow files (`.github/workflows/`): always high, since they change what runs with the repository's secrets.
- Other sensitive paths: at least medium, and high when the agent rated the change medium or high (or didn't rate it).
  These are `Package.swift`, Xcode projects, `Podfile`, `package.json` and the lockfiles (`Package.resolved`,
  `Podfile.lock`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`); `*.entitlements`, `Info.plist` and signing files
  (`*.mobileprovision`, `ExportOptions.plist`); and any path containing `migration`, `auth`, `secret` or `token`.

**Getting the agent to rate.** Assign To adds the request to the prompt while Merge from EdgeTodo is on. For every other
way a task reaches an agent (GitHub, a label), put it in the file the agent reads on every run: `CLAUDE.md` for
Claude, `AGENTS.md` for Codex, `.github/copilot-instructions.md` for Copilot.

```markdown
## Merge risk

End your final comment and the pull request description with exactly one line:
`Merge risk: low|medium|high — <one-line reason>`.
Low: safe to merge after a glance (typos, docs, small isolated fixes). Medium: worth reading closely (behavior changes,
many files). High: needs a careful human review (security, data, build or release settings, workflows, large rewrites).
```

EdgeTodo works out the risk when it first sees the pull request (one extra request) and again whenever you open the
merge popover; a description edited later shows up then.

**This only limits EdgeTodo's button.** The real gate is GitHub's branch protection: require a review (and passing
checks) on your default branch, and nothing merges without it, from EdgeTodo or anywhere else.

<a id="troubleshooting"></a>
## When an agent doesn't respond

1. Open the issue on GitHub (click the chip) and check that the comment, label or assignment is there. If the chip says
   **needs setup** or **no changes**, the agent has answered: its reply says what is missing, and the chip opens it.
2. Check the agent's own setup in its section above: [Claude](#claude), [Codex](#codex), [Copilot](#copilot).
3. Organizations can block third-party GitHub apps. If the agent's app can't be installed or its access is pending,
   an organization owner has to approve it.
4. Fix the setup, then assign the task to the agent again.

## Coming later

- Asking an agent to review a task's pull request from EdgeTodo.
- Agents that run on your Mac.
