import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const gitDirectory = spawnSync("git", ["rev-parse", "--git-dir"], {
	encoding: "utf8",
});

if (gitDirectory.error) throw gitDirectory.error;

if (gitDirectory.status === 0) {
	const configureHooks = spawnSync(
		"git",
		["config", "core.hooksPath", ".githooks"],
		{ stdio: "inherit" },
	);

	if (configureHooks.error) throw configureHooks.error;
	if (configureHooks.status !== 0) {
		process.exit(configureHooks.status ?? 1);
	}
} else if (existsSync(".git")) {
	process.stderr.write(
		gitDirectory.stderr || "Unable to locate the Git repository.\n",
	);
	process.exit(gitDirectory.status ?? 1);
}
