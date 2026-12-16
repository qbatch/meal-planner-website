import { emptyLaunchFields } from "../src/config/site.ts";

const empty = emptyLaunchFields();

if (empty.length > 0) {
  console.error("These launch values are still empty:");
  for (const field of empty) console.error(`- ${field.label} (${field.key})`);
  process.exit(1);
}

console.log("All launch values are set.");
