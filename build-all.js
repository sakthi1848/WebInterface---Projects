const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const projectsOutDir = path.join(rootDir, "projects");
const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

const viteProjects = [
  { source: path.join("attendence", "my-react-app"), target: "attendance-tracker" },
  { source: path.join("calculater", "my-react-app"), target: "calculator" },
  { source: path.join("form validation", "my-react-app"), target: "form-validation" },
  { source: "my-react-app", target: "hobbies" },
  { source: path.join("portfolio", "my-react-app"), target: "personal-portfolio" },
  { source: path.join("profile card", "my-react-app"), target: "student-profile-card" },
  { source: path.join("report card", "my-react-app"), target: "student-report-card" },
  { source: path.join("todu list", "my-react-app"), target: "todo-list" }
];

const htmlProjects = [
  { source: "project.1.html", target: "counter-app" },
  { source: "project 2.html", target: "student-profile-generator" }
];

const hubBackNavSnippet = `
<script>
  (function () {
    if (window.self === window.top) {
      var backBtn = document.createElement("a");
      backBtn.href = "../../index.html";
      backBtn.textContent = "\\u2190 Back to Showcase Hub";
      backBtn.setAttribute("aria-label", "Back to Showcase Hub");
      backBtn.style.cssText = [
        "position:fixed",
        "right:18px",
        "bottom:18px",
        "z-index:99999",
        "display:inline-flex",
        "align-items:center",
        "gap:6px",
        "padding:10px 16px",
        "border-radius:999px",
        "background:rgba(15,23,42,0.92)",
        "color:#f8fafc",
        "border:1px solid rgba(96,165,250,0.45)",
        "box-shadow:0 10px 25px rgba(2,6,23,0.4)",
        "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
        "font-size:13px",
        "font-weight:600",
        "text-decoration:none",
        "backdrop-filter:blur(10px)",
        "transition:transform 0.2s ease,background 0.2s ease"
      ].join(";");
      backBtn.onmouseenter = function () {
        backBtn.style.transform = "translateY(-2px)";
        backBtn.style.background = "rgba(37,99,235,0.95)";
      };
      backBtn.onmouseleave = function () {
        backBtn.style.transform = "translateY(0)";
        backBtn.style.background = "rgba(15,23,42,0.92)";
      };
      window.addEventListener("DOMContentLoaded", function () {
        document.body.appendChild(backBtn);
      });
    }
  })();
</script>
`;

function injectHubNavigation(htmlPath) {
  let content = fs.readFileSync(htmlPath, "utf8");
  if (content.includes("Back to Showcase Hub")) {
    return;
  }
  if (content.includes("</body>")) {
    content = content.replace("</body>", `${hubBackNavSnippet}\n</body>`);
  } else {
    content += `\n${hubBackNavSnippet}`;
  }
  fs.writeFileSync(htmlPath, content, "utf8");
}

function cleanAndCopyDir(src, dest) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
}

function stripMarkdownFences(html) {
  return html
    .replace(/^\s*```html\s*\r?\n/i, "")
    .replace(/\r?\n```\s*$/i, "")
    .trimStart();
}

function buildViteProjects() {
  for (const project of viteProjects) {
    const projectDir = path.join(rootDir, project.source);
    const distDir = path.join(projectDir, "dist");
    const targetDir = path.join(projectsOutDir, project.target);
    const nodeModulesDir = path.join(projectDir, "node_modules");

    console.log(`\n==> Building Vite project: ${project.source} -> projects/${project.target}`);

    if (!fs.existsSync(nodeModulesDir)) {
      console.log(`    Installing dependencies in ${project.source}...`);
      execSync(`${npmCmd} install --legacy-peer-deps`, {
        cwd: projectDir,
        stdio: "inherit"
      });
    }

    execSync(`${npmCmd} run build`, {
      cwd: projectDir,
      stdio: "inherit"
    });

    if (!fs.existsSync(distDir)) {
      throw new Error(`Missing build output at ${distDir}`);
    }

    cleanAndCopyDir(distDir, targetDir);
    injectHubNavigation(path.join(targetDir, "index.html"));
  }
}

function copyHtmlProjects() {
  for (const project of htmlProjects) {
    const srcFile = path.join(rootDir, project.source);
    const targetDir = path.join(projectsOutDir, project.target);
    const targetIndex = path.join(targetDir, "index.html");

    console.log(`\n==> Packaging HTML project: ${project.source} -> projects/${project.target}`);

    fs.rmSync(targetDir, { recursive: true, force: true });
    fs.mkdirSync(targetDir, { recursive: true });

    const rawHtml = fs.readFileSync(srcFile, "utf8");
    const cleanHtml = stripMarkdownFences(rawHtml);
    fs.writeFileSync(targetIndex, cleanHtml, "utf8");
    injectHubNavigation(targetIndex);
  }
}

function main() {
  fs.mkdirSync(projectsOutDir, { recursive: true });
  buildViteProjects();
  copyHtmlProjects();
  console.log("\nAll 10 projects built and packaged into /projects successfully!");
}

main();
