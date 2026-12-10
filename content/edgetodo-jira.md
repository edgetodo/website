# Jira in EdgeTodo

<!-- The app's Jira screens link to #connect, #link, #status, #filter, #edit, #create and #agents on this page, so keep those anchors when
     editing. Copied to the site by `npm run sync-guide` in the website repo. -->

Link a tab to a Jira space and its stories show up as tasks: the ones nobody has taken yet and the ones assigned to you.
Start one, finish one, fix a title or take a story without opening Jira. Changes go both ways.

EdgeTodo works with **Jira Cloud** (sites ending in `atlassian.net`).

- [Connect your Jira site](#connect)
- [Link a tab to a space](#link)
- [Statuses](#status)
- [Editing titles and notes](#edit)
- [Assigning](#assign)
- [Creating stories](#create)
- [Handing stories to Claude and other agents](#agents)
- [Privacy](#privacy)
- [When something doesn't work](#troubleshooting)

<a id="connect"></a>
## Connect your Jira site

Jira doesn't let apps sign in with your password, so EdgeTodo uses an **API token**: a password made only for apps,
which you can revoke at any time.

1. Open **Settings → Jira** in EdgeTodo and click **Open API Tokens Page**. Sign in to Atlassian if it asks.
2. Click **Create API token**, give it a name like "EdgeTodo" and an expiry date, and copy it.
3. Back in EdgeTodo, fill in your Jira address (like `yourcompany.atlassian.net`), the email you sign in to Jira with,
   and the token. Click **Connect**.

EdgeTodo checks the details with Jira before keeping them. Both kinds of token work: a classic one, or one with scopes.
If you choose scopes, include `read:jira-work`, `write:jira-work` and `read:jira-user`.

> **Note:** At work, your Jira admin may have turned API tokens off. If the API tokens page says so, ask them.

<a id="link"></a>
## Link a tab to a space

Right-click a tab (or make a new one) and choose **Link Jira Space…**. Pick the space from the list, or type its key,
like `KAN`, and click **Link**.

The tab shows the space's **stories that are unassigned or assigned to you, and not done**: the ones you could pick up
and the ones you're on. It checks Jira every five minutes and whenever you open the panel after a minute away.

- **Only stories** is on at first. Turn it off to include tasks, bugs and the rest.
- **Edit the search** replaces the built-in search with your own, in Jira's search language (JQL).

A tab links to one thing: a GitHub repository or a Jira space. Unlinking keeps the tasks, as tasks of your own.

<a id="status"></a>
## Statuses

Every team names its statuses differently: "Ready", "In Review", "Dev Complete". Jira also sorts each one into one of
three groups, and EdgeTodo uses those groups, so it works with any workflow without being told the names:

| Jira's group | Where the story goes in EdgeTodo |
|---|---|
| To Do | To Do |
| In Progress | In Progress |
| Done | Completed |

Each story shows its own status name as a chip. A Jira tab uses Jira's colors throughout: gray for To Do, blue for
In Progress and green for Done, on the chips, the circles and the section headings.

- **Filter by status:** see [below](#filter).
- **Start, finish, reopen:** starting a task, checking it off or unchecking it moves its story in Jira. EdgeTodo picks
  the move your workflow allows, and prefers finishing over cancelling: "Closed" rather than "Cancelled".
- **Move To:** right-click a story for the exact status, like "Ready for Review".

<a id="filter"></a>
### Filtering by status

The filter at the top of a Jira tab lists the space's statuses, read from Jira, with how many stories are in each.
Untick the ones you don't want to see, or click **Only** next to one to see just that status. **Show All** brings
everything back.

Tasks of your own (the ones without a story key) have no Jira status, so they go by section instead: they show while
at least one status of their section is ticked. Jira decides which section each status belongs to, not EdgeTodo. In
most workflows "In Review" belongs to In Progress, so with only In Review ticked:

- stories show only if they're In Review;
- your own in-progress tasks still show, since In Review is an In Progress status;
- your own to-do tasks hide, since no To Do status is ticked.

To see only stories, untick every status of a section your tasks are in, or check which section a status belongs to
in Jira (its color: gray is To Do, blue is In Progress, green is Done).

If Jira refuses a move (some workflows need a field filled in first), the task goes back where it was and the tab
shows Jira's reason. Finish that one in Jira.

<a id="edit"></a>
## Editing titles and notes

Change a story's title or notes in EdgeTodo and the change is saved to Jira a few seconds later. Notes become the
story's description: paragraphs, line breaks, and lists starting with `-` or `1.` come out as real lists. Clearing the
notes clears the description.

EdgeTodo only sends what you changed. If someone edited the same field in Jira since the last check, your edit wins.

A description with formatting that plain notes can't hold (headings, bold, links, mentions, images, tables) is never
overwritten. If you edit the notes of such a story, your text stays on your Mac with a pencil mark. Edit that
description in Jira instead.

<a id="assign"></a>
## Assigning

Right-click a story and choose **Assign to Me** to take it, or **Unassign** to give it back. Stories show who has them,
or "Unassigned".

<a id="create"></a>
## Creating stories

A task can become a story in the tab's space:

- **New task:** click the ticket button at the right of the add field, so it lights up, then add the task.
- **A task you already have:** click the ticket button in the buttons over the task, or right-click it and choose
  **Create Jira Story**.

The story gets the task's title, its notes as the description, and no assignee, so anyone can pick it up. It's a
Story, or a Task if the tab includes all types and the space has no Story type. A task already started or checked off
gets that status in Jira too.

Tabs with their own search don't offer this: the search might not show the new story.

<a id="agents"></a>
## Handing stories to Claude and other agents

Coding agents like Claude work on GitHub, so a Jira tab can also name the GitHub repository its space's code is in.
One tab then covers the whole project: the stories, and the agents working on them.

1. Right-click the tab and choose **Jira Space…**. Under **Link Repository**, type the repository, like `yourcompany/app`,
   and click **Add**. This needs EdgeTodo signed in to GitHub (Settings → GitHub).
2. Set up the agent on that repository once, in **Settings → Agents**, as for a GitHub tab.
3. Right-click a story and choose **Hand to Agent**, then the agent.

EdgeTodo then:

- creates an issue in the repository titled with the story's key, like "KAN-17: Fix login", with the story's notes
  and a line asking the agent to use the key in its branch and pull request;
- starts the agent on that issue, shows its progress on the story, and moves the story to In Progress;
- moves the story to Done when the agent's pull request is merged.

Jira's GitHub integration, if your site has it, shows the branch and pull request on the story when the key is in
them. EdgeTodo puts it in the title of a pull request it creates; the agent is asked to use it in the branch name. The issue's title and notes stay as they were sent: later edits to the story aren't copied to it.

The repository's own issues don't show in the tab, and a repository can belong to one tab only. Removing it from the
tab keeps the stories; the issues stay on GitHub.

> **Note:** The issue makes the story's title and notes readable to anyone who can see the repository. The Jira
> address isn't included.

<a id="privacy"></a>
## Privacy

- The token is kept in your Mac's Keychain. Your address and email are kept in EdgeTodo's settings.
- For Jira, EdgeTodo talks only to Atlassian (`atlassian.net` and `api.atlassian.com`), directly, over HTTPS. Nothing
  goes through any other server, and there's no analytics.
- A story goes to GitHub only when you hand it to an agent: then its key, title and notes become an issue in the
  tab's code repository.
- Disconnecting in **Settings → Jira** removes the token. You can also revoke it on Atlassian's API tokens page.

<a id="troubleshooting"></a>
## When something doesn't work

| What you see | What to do |
|---|---|
| "Jira didn't accept that email and API token" | Check the email is the one you sign in to Jira with, and that the token isn't expired. Create a new token if needed. |
| A story isn't in the tab | It's assigned to someone else, done, or (with Only stories on) not a Story. With your own search, check the search in Jira. |
| "Couldn't move … in Jira" | The workflow needs something EdgeTodo can't fill in, or has no move from that status. Move it in Jira. |
| "Couldn't save … in Jira" | Your account can't edit that story. The text stays in EdgeTodo. |
| "Jira asked EdgeTodo to slow down" | Jira limits how often apps ask. EdgeTodo waits and tries again by itself. |
