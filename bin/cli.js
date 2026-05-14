#!/usr/bin/env node

import {
  createI18n,
  I18nConfigError,
  handleConfigError,
} from "../dist/index.mjs";

try {
  await createI18n(process.argv[2]);
} catch (error) {
  if (error instanceof I18nConfigError) {
    handleConfigError();
  } else {
    console.error(
      "Error generating i18n files:",
      error instanceof Error ? error.message : error
    );
  }
  process.exit(1);
}
