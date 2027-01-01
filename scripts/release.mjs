import { appendFileSync } from "node:fs";
import { parseArgs } from "node:util";
import pkg from "../package.json" with { type: "json" };
import release, {
  getLogger,
  resolveConfig,
  resolveEnvCi,
} from "@semantic-release/core";

const { values } = parseArgs({ options: { "dry-run": { type: "boolean" } } });
const { env, stdout, stderr } = process;
const cwd = process.cwd();
const envCi = resolveEnvCi({ cwd, env });

if (!envCi.isPr) {
  const logger = getLogger({ stdout, stderr });
  const context = { cwd, env, envCi, stdout, stderr, logger };
  // Las ramas permitidas y los plugins se definen en .releaserc.json.
  const dryRun =
    env.GITHUB_ACTIONS !== "true" ||
    env.GITHUB_EVENT_NAME !== "push" ||
    values["dry-run"] === true;
  const { options, plugins } = await resolveConfig(
    context,
    { dryRun },
    { buildPlugins: true },
  );
  const result = await release({ context: { ...context, options }, plugins });
  if (dryRun && env.GITHUB_OUTPUT) {
    // Los pushes sin release siguen compilando la versión actual.
    const version = result?.nextRelease?.version ?? pkg.version;
    appendFileSync(env.GITHUB_OUTPUT, `version=${version}\n`);
  }
}
