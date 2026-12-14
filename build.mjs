// Builds the static site into dist/: the EdgeTodo home page and its guides, rendered from content/edgetodo-agents.md
// and content/edgetodo-jira.md (copies of EdgeTodo's docs/agents.md and docs/jira.md; `npm run sync-guide` refreshes
// them). EdgeTodo's links point at /, /agents with the guide's anchors (#claude, #codex, #copilot, #images, #from-chat)
// and /jira (#connect, #link, #status, #edit, #create), so keep those paths; vercel.json redirects the older /edgetodo paths. No third-party requests: system fonts only.
import { marked } from "marked";
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from "node:fs";

// The one place the install command lives.
const TAP = "edgetodo/tap";
const INSTALL = `brew install --cask ${TAP}/edgetodo`;
// Always the newest release's file: every release from 2026.12.1 on names it EdgeTodo.dmg (EdgeTodo's release.sh).
const DOWNLOAD = "https://github.com/edgetodo/homebrew-tap/releases/latest/download/EdgeTodo.dmg";
const YEAR = new Date().getFullYear();

function page({ title, description, current, body }) {
  const link = (href, label) => `<a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="site">
  <a class="brand" href="/"><img src="/icon.svg" alt="">EdgeTodo</a>
  <nav>${link("/#install", "Install")}${link("/agents", "Agents guide")}${link("/jira", "Jira guide")}</nav>
</header>
${body}
<footer>
  <span>© ${YEAR} Modest Apps</span>
  <a href="/agents">Agents guide</a>
  <a href="/jira">Jira guide</a>
</footer>
</body>
</html>
`;
}

const copyScript = `<script>
document.querySelectorAll("[data-copy]").forEach((button) => button.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = "Copied"; }
  catch { button.textContent = "Select and copy"; }
  setTimeout(() => { button.textContent = "Copy"; }, 1600);
}));
</script>`;

// A screenshot in the visitor's own light or dark look: src/shots/{light,dark}-NAME.jpg, captured at 2x; width and height
// are its size in points.
const shot = (name, alt, width = 490, height = 620) => `<picture class="shot">
      <source srcset="/shots/dark-${name}.jpg" media="(prefers-color-scheme: dark)">
      <img src="/shots/light-${name}.jpg" alt="${alt}" width="${width}" height="${height}" decoding="async">
    </picture>`;

const feature = (title, text) => `<div><h3>${title}</h3><p>${text}</p></div>`;
const steps = (items) => `<ol>${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;

const home = page({
  title: "EdgeTodo: your todo list at the edge of the screen",
  description: "A todo list for the Mac that slides in from the edge of the screen, with your GitHub issues in it.",
  current: "/",
  body: `<main class="product">
  <div class="intro-split">
    <div class="hero">
      <img src="/icon.svg" alt="EdgeTodo icon">
      <div>
        <h1>EdgeTodo</h1>
        <p class="lede">A todo list for the Mac that waits at the edge of your screen. Move the pointer there and your
        tasks slide in. Move away and they're gone.</p>
      </div>
    </div>
    ${shot("personal", "The EdgeTodo panel at the right edge of the screen: a Personal tab with reminders, how long each task has waited, and the buttons over the task under the pointer")}
  </div>

  <div class="pillars">
    <a href="#everyday"><h3>Remember everything</h3><p>Tasks and reminders in plain words, and a glance at how long each one has waited.</p></a>
    <a href="#scripts"><h3>Run your scripts</h3><p>Keep the commands you use every day as tasks, and run any of them with one click.</p></a>
    <a href="#github"><h3>Work with GitHub</h3><p>Your issues as tasks. Assign one to yourself, a teammate or an AI agent in a glance.</p></a>
  </div>

  <section class="install" id="install">
    <h2>Install</h2>
    <p><a class="download" href="${DOWNLOAD}">Download for Mac</a></p>
    <p class="small">Open the download and drag EdgeTodo to Applications. Requires macOS 14 or later.</p>
    <p class="small">Or install it with <a href="https://brew.sh">Homebrew</a>:</p>
    <div class="cmd"><code>${INSTALL}</code><button type="button" data-copy="${INSTALL}">Copy</button></div>
  </section>

  <section class="group" id="everyday">
    <h2>For everything on your mind</h2>
    <p class="intro">You don't need to be a developer. EdgeTodo is a quick place to put things down and find them again.</p>
    <div class="features">
      ${feature("Always one move away", "Point at the right or left edge of the screen, or press ⌃⌥Space. Prefer the menu bar? Open it from there.")}
      ${feature("Reminders in plain words", "Type “call the dentist tomorrow 3pm” and the reminder is set. No date pickers.")}
      ${feature("See what's been waiting", "Each task shows how long it's been on your list, and turns orange after two weeks.")}
      ${feature("Tabs, notes and subtasks", "Keep work and home apart in tabs. Add notes, subtasks, screenshots and files to any task.")}
      ${feature("A focus timer", "Start a timer on a task, work, then take a break. It keeps running while the list is away.")}
      ${feature("From your AI chat", `Ask Claude or Copilot to add something to your list without leaving the chat. <a href="/agents#from-chat">How</a>.`)}
    </div>
  </section>

  <section class="group" id="scripts">
    <h2>Commands you run every day, one click away</h2>
    <p class="intro">Any task can be a script. Keep the commands you use all the time in a tab, and run them from the edge of the screen.</p>
    <div class="with-shot">
    <div class="columns">
      <div>
        <h3>Make a script</h3>
        ${steps(["Add a task, like “Deploy staging”.", "Open it and switch on <strong>Script</strong>.", "Type the commands, one per line."])}
      </div>
      <div class="after">
        <h3>Run it</h3>
        <p>Click the green terminal button on the task. It opens in Terminal or iTerm and runs each line in order.
        The task shows the command and when you last ran it.</p>
      </div>
    </div>
    ${shot("scripts", "A Scripts tab: tasks like Start Pantry dev server and Run the tests, each with its command and when it last ran")}
    </div>
  </section>

  <section class="group" id="github">
    <h2>For developers: a glance instead of a dozen clicks</h2>
    <p class="intro">Link a tab to a GitHub repository and its issues show up as tasks, kept in sync both ways.
    Say a new issue came in and you want Copilot to take it:</p>
    <div class="with-shot">
    <div class="columns">
      <div class="before">
        <h3>The usual way</h3>
        ${steps(["Switch to the browser", "Open GitHub, sign in if it asks", "Find the repository", "Open Issues and look through the list", "Open the issue", "Assign it"])}
      </div>
      <div class="after">
        <h3>With EdgeTodo</h3>
        ${steps(["Move the pointer to the edge of the screen. The issue is already there, as a task.", "Right-click it, choose <strong>Assign To</strong>, then yourself, a teammate or an agent."])}
        <p class="small">No browser, no searching. The list slides away when you move on.</p>
      </div>
    </div>
    ${shot("pantry", "A tab linked to a GitHub repository: its issues as tasks, one with Claude working on it and one whose pull request is ready to create", 520, 642)}
    </div>
    <p class="more">Claude, Codex and Copilot can take tasks straight from your list, and you follow their pull requests
    there too. <a href="/agents">Set up an agent</a>.</p>
    <p class="more">Your team tracks work in Jira? Link a tab to a Jira space instead: its stories as tasks, statuses
    and edits kept in sync both ways. <a href="/jira">How it works</a>.</p>
    <div class="with-shot another">
      <div class="section">
        <h3>The whole repository at a glance</h3>
        <p>Click the progress ring at the bottom of a GitHub tab to see where things stand:</p>
        <ul>
          <li>Issues open, in progress, unassigned, or gone quiet</li>
          <li>Pull requests waiting for you, and what was merged this week</li>
          <li>Whether the checks pass on your main branch</li>
          <li>What your agents are working on, and how much you finished today</li>
        </ul>
        <p>Click a number to open that list on GitHub.</p>
      </div>
      ${shot("dashboard", "The dashboard of a GitHub tab: counts of issues and pull requests, passing checks on main, two tasks handed to agents, and the tab's own progress", 520, 700)}
    </div>
  </section>

  <section class="section" id="start">
    <h2>Getting started</h2>
    ${steps([
      "Install EdgeTodo and open it. Its icon appears in the menu bar.",
      "Move the pointer to the right edge of the screen, or press <strong>⌃⌥Space</strong>. A short welcome shows you around.",
      "Type a task and press Return. Add a time, like “tomorrow 9am”, for a reminder.",
      "For GitHub, right-click a tab and choose <strong>Link GitHub Repo…</strong> For Jira, connect in <strong>Settings → Jira</strong>, then choose <strong>Link Jira Space…</strong>",
    ])}
  </section>

  <section class="section" id="trust">
    <h2>Safe to install, private by design</h2>
    <p><strong>Checked by Apple.</strong> EdgeTodo is signed with an Apple Developer ID and notarized: Apple scanned it for
    malware before release, and macOS checks that signature before it opens the app.</p>
    <p><strong>Nothing leaves your Mac unless you ask.</strong> Your tasks are stored on your Mac. Only tabs you link to
    GitHub or Jira talk to them, directly. No account, no analytics, no tracking.</p>
  </section>

  <section class="section" id="update">
    <h2>Update and uninstall</h2>
    <p><strong>Downloaded it?</strong> Choose <strong>Check for Updates…</strong> in EdgeTodo's menu. It downloads a new
    version for you; quit EdgeTodo and drag the new one to Applications. EdgeTodo only checks when you ask. To remove it,
    quit it and drag it from Applications to the Trash.</p>
    <p><strong>Installed with Homebrew?</strong> Update with <code>brew upgrade --cask edgetodo</code>. Remove it with
    <code>brew uninstall --cask edgetodo</code>; add <code>--zap</code> to remove its data too.</p>
    <p><strong>macOS asks for your password?</strong> If you linked GitHub or Jira, EdgeTodo keeps that sign-in in your
    Mac's Keychain, the same place Safari keeps passwords. macOS may ask once whether EdgeTodo can still use it, for example
    after you moved to a new Mac. It says "EdgeTodo wants to use your confidential information". Type your Mac's login
    password and choose <strong>Always Allow</strong>. The password goes to macOS, not to EdgeTodo. If you choose Deny, the
    linked tabs stop syncing until you sign in again.</p>
  </section>
</main>
${copyScript}`,
});

// A guide: the markdown's own <a id> anchors stay as they are; its first heading becomes the page title.
function guidePage({ file, title, description, current }) {
  const source = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->\s*/g, "");
  const [, heading, rest] = source.match(/^# (.+)\n([\s\S]*)$/);
  const html = marked.parse(rest)
    .replaceAll("<table>", '<div class="table"><table>')
    .replaceAll("</table>", "</table></div>")
    .replaceAll("<blockquote>\n<p><strong>Note:</strong>", '<blockquote class="note">\n<p><strong>Note:</strong>');
  return page({
    title, description, current,
    body: `<main class="guide">
  <header><span class="eyebrow">EdgeTodo guide</span><h1>${heading}</h1></header>
  <article class="doc">
${html}
  </article>
</main>`,
  });
}

const guide = guidePage({
  file: "content/edgetodo-agents.md",
  title: "Agents in EdgeTodo",
  description: "Set up Claude, Codex or Copilot once, then hand them tasks from EdgeTodo.",
  current: "/agents",
});

const jira = guidePage({
  file: "content/edgetodo-jira.md",
  title: "Jira in EdgeTodo",
  description: "Link a tab to a Jira space: its stories as tasks, kept in sync both ways.",
  current: "/jira",
});

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/agents", { recursive: true });
mkdirSync("dist/jira", { recursive: true });
cpSync("src/style.css", "dist/style.css");
cpSync("src/icon.svg", "dist/icon.svg");
cpSync("src/shots", "dist/shots", { recursive: true });
writeFileSync("dist/index.html", home);
writeFileSync("dist/agents/index.html", guide);
writeFileSync("dist/jira/index.html", jira);
console.log("Built dist/: /, /agents and /jira");
