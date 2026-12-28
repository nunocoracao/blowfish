#!/usr/bin/env node
/*
  The sites on https://blowfish.page/users/. Each one is a file in
  exampleSite/data/users/ and a screenshot in exampleSite/assets/users/.

    node scripts/users.cjs add <url> [title]   add a site and take its screenshot
    node scripts/users.cjs check               test every site, report problems
    node scripts/users.cjs shots [count]       retake the oldest screenshots

  The workflows use two more commands. "request" handles an "Add my site" issue
  and only writes to a folder; "apply" checks that folder and copies it here.
  They run in separate jobs, so that no page is opened with a token at hand.
*/
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dataDir = path.join(root, "exampleSite/data/users");
const imageDir = path.join(root, "exampleSite/assets/users");
const types = [
  "Personal site",
  "Blog",
  "Portfolio",
  "Business",
  "Project",
  "Community",
  "Education",
  "Photography",
];
const maxImageSize = 400 * 1024;

const messages = {
  ok: "Thank you! Your site was found and a pull request to add it is open. It appears on the users page once that is merged.",
  invalid:
    "The site name or address could not be read. Please edit this issue: the address must be a full one, such as `https://example.com`.",
  duplicate:
    "This site is already on the users page. If its entry is wrong, please say so here.",
  unreachable:
    "The site did not load. Please check the address and edit this issue to try again.",
  notBlowfish:
    "The site loaded, but no sign of Blowfish was found on it. Please check that the address is the page that uses the theme, and edit this issue to try again. If it does use Blowfish, say so here and a maintainer will take a look.",
  screenshot:
    "The site loaded, but its screenshot could not be taken. A maintainer will take a look.",
};

const today = () => new Date().toISOString().slice(0, 10);
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const writeJson = (file, value) =>
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
const clean = (text, max) =>
  String(text || "")
    .replace(/[\p{C}<>`]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

function parseUrl(text) {
  try {
    const url = new URL(String(text).trim());
    const named =
      /\.[a-z][a-z0-9-]*$/i.test(url.hostname) &&
      !/\.(local|internal|localhost)$/i.test(url.hostname);
    if (
      !/^https?:$/.test(url.protocol) ||
      url.username ||
      url.password ||
      url.port ||
      !named
    )
      return null;
    url.hash = "";
    return url;
  } catch {
    return null;
  }
}

// The file name of a site: its address without the scheme and "www.".
const siteId = (url) =>
  (url.hostname.replace(/^www\./, "") + url.pathname)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 100);

const siteIds = () =>
  fs
    .readdirSync(dataDir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.slice(0, -5));

// New sites go to the end of the page.
const nextOrder = () =>
  Math.max(
    0,
    ...siteIds().map((id) => readJson(path.join(dataDir, `${id}.json`)).order),
  ) + 1;

async function get(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: {
      "user-agent":
        "Mozilla/5.0 (compatible; blowfish-users; +https://blowfish.page/users/)",
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return { text: (await response.text()).slice(0, 5e6), url: response.url };
}

// "ok", "notBlowfish" or "unreachable", and for "ok" the addresses that the
// site sent us on to. The theme's name can be missing from
// the page, but these class names are always in its stylesheet.
async function inspect(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      let page = await get(url);
      const visited = [page.url];
      // Multilingual sites often send visitors on to a language with this tag.
      const refresh = page.text.match(
        /<meta[^>]*http-equiv=["']?refresh[^>]*url=([^"'> ]+)/i,
      );
      if (refresh) {
        page = await get(new URL(refresh[1], page.url));
        visited.push(page.url);
      }
      if (/blowfish/i.test(page.text)) return { status: "ok", visited };
      const css = page.text.match(
        /href=["']?([^"' >]*main\.bundle\.min[^"' >]*\.css)/,
      );
      const styles = css
        ? (await get(new URL(css[1], page.url))).text
        : page.text;
      return {
        status: /thumbnailshadow|single_hero|zen-mode/.test(styles)
          ? "ok"
          : "notBlowfish",
        visited,
      };
    } catch (error) {
      if (attempt === 2) {
        const reason =
          error.cause?.code ||
          (error.name === "TimeoutError" ? "timed out" : error.message);
        return { status: "unreachable", reason };
      }
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

async function withBrowser(work) {
  const browser = await require("puppeteer").launch({
    defaultViewport: { width: 1280, height: 800 },
  });
  try {
    return await work(async (url, file) => {
      const context = await browser.createBrowserContext();
      try {
        const page = await context.newPage();
        // Slow third parties must not hold up the screenshot.
        const response = await page
          .goto(url, { waitUntil: "load", timeout: 30000 })
          .catch((error) => {
            if (error.name !== "TimeoutError") throw error;
          });
        if (response && !response.ok())
          throw new Error(`HTTP ${response.status()}`);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        // Some pages add their images with a script, after the load event.
        await page
          .waitForFunction(
            () =>
              [...document.images].every(
                (image) =>
                  image.complete ||
                  image.getBoundingClientRect().top >= innerHeight ||
                  image.getBoundingClientRect().bottom <= 0,
              ),
            { timeout: 10000 },
          )
          .catch((error) => {
            if (error.name !== "TimeoutError") throw error;
          });
        await page.screenshot({ path: file, type: "webp", quality: 50 });
      } finally {
        await context.close();
      }
    });
  } finally {
    await browser.close();
  }
}

// Runs work on every item, a few at a time.
async function each(items, limit, work) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (let item; (item = queue.shift()) !== undefined;) await work(item);
    }),
  );
}

// Checks a site and writes <id>.json and <id>.webp to the given folders.
async function create({ title, address, source, tags }, dataTo, imagesTo) {
  const url = parseUrl(address);
  const name = clean(title, 80);
  if (!url || !name) return { status: "invalid" };
  const id = siteId(url);
  if (siteIds().includes(id)) return { status: "duplicate" };
  const { status, visited } = await inspect(url.href);
  if (status !== "ok") return { status };
  // A second address of a listed site redirects to the first.
  if (visited.some((href) => siteIds().includes(siteId(new URL(href)))))
    return { status: "duplicate" };
  try {
    await withBrowser((shoot) =>
      shoot(url.href, path.join(imagesTo, `${id}.webp`)),
    );
  } catch (error) {
    console.error(error.message);
    return { status: "screenshot" };
  }
  const site = { title: name, url: url.href };
  const repo = parseUrl(source);
  if (repo) site.source = repo.href;
  writeJson(path.join(dataTo, `${id}.json`), {
    ...site,
    tags,
    added: today(),
    screenshot: today(),
    order: nextOrder(),
  });
  return { status: "ok", id };
}

const commands = {
  async add(address, title) {
    const url = parseUrl(address);
    const result = await create(
      { title: title || url?.hostname, address, tags: ["Personal site"] },
      dataDir,
      imageDir,
    );
    console.log(
      result.id
        ? `Added ${result.id}. Set its tags in exampleSite/data/users/${result.id}.json.`
        : messages[result.status],
    );
    if (!result.id) process.exitCode = 1;
  },

  // ISSUE_BODY comes from .github/ISSUE_TEMPLATE/03-add-site.yml.
  async request(out) {
    const sections = {};
    for (const part of (process.env.ISSUE_BODY || "")
      .replace(/\r/g, "")
      .split(/^### /m)
      .slice(1)) {
      const [heading, ...text] = part.split("\n");
      const value = text.join("\n").trim();
      sections[heading.trim()] = value === "_No response_" ? "" : value;
    }
    const chosen = (sections["Type of site"] || "")
      .split(",")
      .map((type) => type.trim());
    const tags = types.filter((type) => chosen.includes(type));
    fs.mkdirSync(out, { recursive: true });
    const result = await create(
      {
        title: sections["Site name"],
        address: sections["Site address"],
        source: sections["Source code"],
        tags: tags.length ? tags : ["Personal site"],
      },
      out,
      out,
    );
    writeJson(path.join(out, "result.json"), result);
    console.log(result);
  },

  // Trusts nothing in the folder: the job that wrote it has opened the site.
  async apply(out) {
    const result = readJson(path.join(out, "result.json"));
    const status = Object.hasOwn(messages, result.status)
      ? result.status
      : "invalid";
    if (status === "ok") {
      const site = readJson(
        path.join(out, `${path.basename(String(result.id))}.json`),
      );
      const url = parseUrl(site.url);
      const id = url && siteId(url);
      if (!id || id !== result.id || siteIds().includes(id))
        throw new Error("Unexpected site");
      const image = fs.readFileSync(path.join(out, `${id}.webp`));
      if (
        image.length > maxImageSize ||
        image.toString("latin1", 8, 12) !== "WEBP"
      )
        throw new Error("Unexpected image");
      const source = parseUrl(site.source);
      writeJson(path.join(dataDir, `${id}.json`), {
        title: clean(site.title, 80),
        url: url.href,
        ...(source && { source: source.href }),
        tags: types.filter((type) => site.tags.includes(type)),
        added: today(),
        screenshot: today(),
        order: nextOrder(),
      });
      fs.writeFileSync(path.join(imageDir, `${id}.webp`), image);
    }
    fs.writeFileSync(path.join(out, "message.md"), messages[status] + "\n");
    if (process.env.GITHUB_OUTPUT) {
      const id = status === "ok" ? result.id : "";
      fs.appendFileSync(
        process.env.GITHUB_OUTPUT,
        `status=${status}\nid=${id}\n`,
      );
    }
    console.log(status);
  },

  async check(report) {
    const problems = { unreachable: [], notBlowfish: [] };
    const ids = siteIds();
    await each(ids, 12, async (id) => {
      const { url } = readJson(path.join(dataDir, `${id}.json`));
      const { status, reason } = await inspect(url);
      if (status !== "ok")
        problems[status].push(
          `- ${url}${reason ? ` (${clean(reason, 60)})` : ""} - \`${id}.json\``,
        );
    });
    const count = problems.unreachable.length + problems.notBlowfish.length;
    const section = (title, lines) =>
      lines.length ? `\n### ${title}\n\n${lines.sort().join("\n")}\n` : "";
    const text =
      `${count} of ${ids.length} sites on the [users page](https://blowfish.page/users/) need a look (${today()}).\n` +
      section("Did not load", problems.unreachable) +
      section("No sign of Blowfish", problems.notBlowfish) +
      "\nNothing is removed by itself. To remove a site, delete its file in `exampleSite/data/users/` and its screenshot in `exampleSite/assets/users/`.\n";
    if (report) fs.writeFileSync(report, text);
    console.log(text);
  },

  async shots(count = "12") {
    const sites = siteIds()
      .map((id) => ({ id, ...readJson(path.join(dataDir, `${id}.json`)) }))
      .sort(
        (a, b) =>
          (a.screenshot || "").localeCompare(b.screenshot || "") ||
          a.id.localeCompare(b.id),
      )
      .slice(0, Number(count));
    await withBrowser((shoot) =>
      each(sites, 4, async ({ id, ...site }) => {
        // A dead or changed site keeps its last good screenshot, and moves to the end of the queue.
        const { status } = await inspect(site.url);
        if (status === "ok") {
          const file = path.join(imageDir, `${id}.webp`);
          const next = path.join(imageDir, `.${id}.webp`);
          try {
            await shoot(site.url, next);
            fs.renameSync(next, file);
          } catch (error) {
            fs.rmSync(next, { force: true });
            console.error(`${id}: ${error.message}`);
          }
        }
        writeJson(path.join(dataDir, `${id}.json`), {
          ...site,
          screenshot: today(),
        });
        console.log(`${id}: ${status}`);
      }),
    );
  },
};

const [command, ...args] = process.argv.slice(2);
if (!Object.hasOwn(commands, command || "")) {
  console.error(
    "Usage: node scripts/users.cjs add <url> [title] | check [report.md] | shots [count]",
  );
  process.exit(1);
}
commands[command](...args).catch((error) => {
  console.error(error);
  process.exit(1);
});
