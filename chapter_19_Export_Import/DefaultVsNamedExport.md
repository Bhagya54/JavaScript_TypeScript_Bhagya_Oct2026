# Default Export vs Named Export

Files compared:

| Type | Exporter | Importer |
|---|---|---|
| Default | `168_DefaultLogger.js` | `168_Default_Export_Import.js` |
| Named | `167_utils.js` | `167_Export_Import_Utils.js` |

---

## What Are Export and Import Required For?

By default, everything in a module (file) is **private** to that file.
`export` makes it available to other files. `import` brings it into the file that needs it.

They are required for:

- **Reuse**: write `formatUpperCaseString` once, use it in many test files.
- **Organization**: keep utilities, loggers and test cases in separate files.
- **Easy maintenance**: change `BASE_URL` in one place, every importing file gets the new value.
- **Avoiding name clashes**: each file has its own scope. Clashing imports can be renamed with `as`.
- **Clear dependencies**: the `import` lines show what a file uses.

### What is Default Export required for?

It marks the **one main thing** a file provides. The importer can choose any name for it.

Example: `168_DefaultLogger.js` exists mainly to provide a logger, so `log` is the default export.

Common in test automation: one page object class per file, or a config object.

### What is Named Export required for?

It shares **several things** from one file. The importer picks only what it needs, by name.

Example: `167_utils.js` provides both `BASE_URL` and `formatUpperCaseString`.

Common in test automation: helper functions, constants, test data.

---

## 1. Key Differences

### 1.1 How many per file?
- **Default**: only **ONE** per module.
- **Named**: **as many as you want**.

### 1.2 Export syntax
```js
// Default
export default function log(message) { ... }

// Named
export let BASE_URL = "https://api.staging.com";
export function formatUpperCaseString(name) { ... }
```

### 1.3 Import syntax
```js
// Default: NO braces
import logger from './168_DefaultLogger.js'

// Named: braces required
import { BASE_URL, formatUpperCaseString } from './167_utils.js'
```

### 1.4 Import name
- **Default**: any name works. `log` was exported, `logger` is imported. No `as` needed.
- **Named**: name must match the export. To change it, use `as`.

```js
import logger from './168_DefaultLogger.js'                  // free rename
import { BASE_URL as var_utils } from './167_utils.js'       // rename needs "as"
```

### 1.5 Mistake safety
- **Default**: wrong or inconsistent names are accepted silently. Harder to search for.
- **Named**: wrong name gives an import error right away.

---

## 2. Side-by-Side Summary

| Feature | Default Export | Named Export |
|---|---|---|
| Max per module | 1 | Unlimited |
| Export keyword | `export default` | `export` |
| Import braces `{}` | No | Yes |
| Import name | Anything | Must match (or use `as`) |
| Rename on import | Just pick a name | `as` keyword |
| Typo protection | Weak | Strong |
| Editor autocomplete | Weaker | Better |
| Best for | One main thing | Many helpers / constants |

---

## 3. Mixed: Both in One File

`168_DefaultLogger.js`
```js
export default function log(message) {          // default
    console.log("Default Logger-[LOG]:", message)
}

export function log2(message) {                 // named
    console.log("[LOG]:", message)
}
```

`168_Default_Export_Import.js`
```js
import logger, { log2 } from './168_DefaultLogger.js'
//     ^default  ^named

logger("Start the testcase")
log2("Calling named export")
```

Rule: **default first, named in braces after.**

---

## 4. Real Case: Name Clash

Both `167_utils.js` and `166_testutils.js` export `BASE_URL`.
Named import + `as` fixes it:

```js
import { BASE_URL as var_utils, formatUpperCaseString } from "./167_utils.js";
import { BASE_URL as var_testutils, formatTestName as ft } from "./166_testutils.js";
```

---

## 5. When to Use Which

| Use **Default** when | Use **Named** when |
|---|---|
| File has one clear purpose | File is a toolbox of helpers/constants |
| Exporting a class or main function (logger, page object) | You want consistent names across the project |
| Importer should choose its own name | You want better autocomplete and refactoring |

Tip: many teams prefer named exports only, for easier search and refactor.
