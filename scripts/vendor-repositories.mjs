#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const manifest = JSON.parse(fs.readFileSync(path.join(root, "VENDOR-REPOSITORIES.json"), "utf8"));
const vendorRoot = path.join(root, "vendor");
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "cinematic-vendor-"));
fs.mkdirSync(vendorRoot, { recursive: true });
const report = [];

function run(cmd, args, cwd = root) {
  const result = spawnSync(cmd, args, { cwd, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  if (result.status !== 0) throw new Error((result.stderr || result.stdout || cmd + " failed").trim());
  return result.stdout || "";
}
function hasLicense(dir) {
  return fs.readdirSync(dir).some(name => /^(LICENSE|LICENCE|COPYING|NOTICE|COPYRIGHT)(\.|$)/i.test(name));
}

try {
  for (const [slug, url, purpose] of manifest.repositories) {
    const destination = path.join(vendorRoot, slug);
    const temp = path.join(tempRoot, slug);
    if (fs.existsSync(destination)) {
      report.push({ slug, status: "already-present", url, purpose });
      continue;
    }
    try {
      run("git", ["clone", "--depth", "1", "--no-tags", url, temp]);
      if (!hasLicense(temp)) {
        fs.rmSync(temp, { recursive: true, force: true });
        report.push({ slug, status: "skipped-no-root-license", url, purpose });
        continue;
      }
      fs.rmSync(path.join(temp, ".git"), { recursive: true, force: true });
      fs.renameSync(temp, destination);
      report.push({ slug, status: "vendored", url, purpose });
      console.log("VENDORIZADO " + slug);
    } catch (error) {
      fs.rmSync(temp, { recursive: true, force: true });
      report.push({ slug, status: "failed", url, purpose, error: error.message });
      console.error("FALHOU " + slug + ": " + error.message);
    }
  }
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
const rows = report.map(item => "| " + item.slug + " | " + item.status + (item.error ? ": " + item.error.replaceAll("|", "\\|") : "") + " | " + item.url + " |");
const output = [
  "# Relatório de incorporação de repositórios",
  "",
  "Gerado por scripts/vendor-repositories.mjs.",
  "",
  "| Repositório | Estado | Origem |",
  "|---|---|---|",
  ...rows,
  "",
  "## Observações",
  "",
  "- vendored: código-fonte incorporado em vendor/; avisos e arquivos de licença foram preservados.",
  "- skipped-no-root-license: nenhuma licença/aviso foi encontrado na raiz; a cópia foi recusada.",
  "- failed: falha de rede, repositório indisponível ou erro de Git; tente novamente.",
  "- A importação rasa (--depth 1) inclui o estado atual da branch padrão, não todo o histórico Git.",
  "- Submódulos, objetos Git LFS externos e assets hospedados fora do Git não são garantidos.",
  "- Confira a licença de cada upstream antes de redistribuir ou usar comercialmente.",
  "",
  "Resultado: " + report.filter(x => x.status === "vendored").length + " incorporados; " +
    report.filter(x => x.status === "skipped-no-root-license").length + " ignorados por licença; " +
    report.filter(x => x.status === "failed").length + " falhas."
].join("\n");
fs.writeFileSync(path.join(root, "VENDOR-REPORT.md"), output + "\n", "utf8");
console.log(output);
if (report.some(item => item.status === "failed")) process.exitCode = 1;
