import { execFileSync } from "node:child_process";

// El plugin de Git crea el commit y semantic-release añade la etiqueta.
export function prepare(_, { cwd, env, nextRelease }) {
  execFileSync(
    "npm",
    [
      "version",
      nextRelease.version,
      "--no-git-tag-version",
      "--allow-same-version",
      "--ignore-scripts",
    ],
    { cwd, env, stdio: "inherit" },
  );
}
