import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function verifyRelease(_, { env, nextRelease }) {
  if (env.BUILD_VERSION !== undefined && env.BUILD_VERSION !== nextRelease.version) {
    throw new Error("La versión de los artefactos no coincide con la release.");
  }
}

// El plugin de Git crea el commit y semantic-release añade la etiqueta.
export function prepare(_, { cwd, env, nextRelease }) {
  const version = nextRelease.version;
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error("Se requiere una versión estable de main.");
  }
  const path = join(cwd, "app.json");
  const app = JSON.parse(readFileSync(path, "utf8"));
  const { expo } = app;
  if (expo.version !== version) {
    expo.version = version;
    expo.android.versionCode += 1;
  }
  const code = expo.android.versionCode;
  if (!Number.isInteger(code) || code < 1 || code > 2100000000) {
    throw new Error("versionCode de Android no válido.");
  }
  execFileSync(
    "npm",
    [
      "version",
      version,
      "--no-git-tag-version",
      "--allow-same-version",
      "--ignore-scripts",
    ],
    { cwd, env, stdio: "inherit" },
  );
  writeFileSync(path, JSON.stringify(app, null, 2) + "\n");
}

// Los jobs de compilación y publicación parten del mismo commit.
if (import.meta.main) {
  prepare(null, {
    cwd: process.cwd(),
    env: process.env,
    nextRelease: { version: process.argv[2] },
  });
}
