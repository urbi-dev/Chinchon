import { parseArgs } from "node:util";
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
  await release({ context: { ...context, options }, plugins });
}
