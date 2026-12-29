# JavaScript & TypeScript Learning Journey

A hands-on, chapter-by-chapter collection of JavaScript and TypeScript practice files. Each
chapter contains numbered `.js` files that build on the previous ones, moving from language
basics through arrays, functions, and eventually TypeScript.

## How to Run

Any file can be executed directly with Node.js:

```bash
node chapter_10_Arrays/91_Checking_Array.js
```

## Curriculum

| Chapter | Topic |
| --- | --- |
| `chapter_01_Basics` | Setup verification and running your first JavaScript |
| `chapter_02_JavaScriptConcepts` | Core JavaScript concepts and fundamentals |
| `chapter_03_Identifier_Literals` | Identifier rules, naming conventions, comments, VS Code shortcuts |
| `chapter_04_var_let_const_scope` | `var` / `let` / `const`, block vs function scope, hoisting |
| `chapter_05_Literal` | Literals, `null` vs `undefined`, number and string literals, template literals |
| `chapter_06_Operators` | Assignment, arithmetic, modulus, exponent, comparison, logical, ternary, typeof, nullish, increment/decrement |
| `chapter_07_ControlStatements` | `if` / `else if` / `else` with real-world and interview-style examples |
| `chapter_08_switch_statement` | `switch`, `break`, `default`, grouping cases, interview questions |
| `chapter_09_Loops` | `for`, `while`, `do-while`, retry patterns, interview questions |
| `chapter_10_Arrays` | Creating, accessing, modifying, searching, iterating, transforming, sorting, slicing, checking arrays |
| `chapter_11_Functions` | Declarations, expressions, arrow functions, IIFE, default/rest/spread parameters, scope, closures, higher-order functions |
| `chapter_12_Strings` | String basics, properties, searching, substrings, transforming, conversion, palindrome/anagram/slug/identifier/keyword tasks |
| `chapter_13_Objects` | Creating objects, copy by reference, equality, JSON vs JS object, property descriptors, methods, destructuring, spread, `Object.keys/values/entries`, `let` vs `const` |
| `chapter_14_2D_Array` | 2D arrays/matrices, nested loops, row/diagonal sums, triangle and pyramid patterns |
| `chapter_15_CallBack` | Callback functions, sync vs async callbacks, `setTimeout`, callback hell, callbacks with parameters and return values |
| `chapter_16_Promises` | Promise creation, resolve/reject, `then/catch/finally`, escaping callback hell, `Promise.all` vs `allSettled`, interview questions |
| `chapter_17_Async_Await` | `async`/`await`, `try/catch/finally`, flattening promise chains, parallel (`Promise.all`) vs sequential awaits, interview questions |
| `chapter_18_Export_Import` | ES module `export`/`import`, named vs default exports, renaming with `as`, name clashes, comparison notes |
| `chapter_18_Playwright_Basics` | Playwright Test setup, config, codegen, first spec files (title checks, login flow on QAKart) |
| `chapter_19_Class_Object` | Classes & objects, constructors (default/parameterized), real usage, interview questions, public vs private (`#`) fields, `static` members |
| `chapter_20_Encapsulation` | Encapsulation with private `#` fields, getters/setters, guarded updates, class interview questions |
| `chapter_21_Inheritance` | `extends`, `super()`, single, multi-level and hierarchical inheritance, why JS has no multiple inheritance |
| `chapter_22_Polymorphism` | Method overriding, `super.method()`, runtime polymorphism, Page Object Model example |
| `chapter_23_Typescript_Basics` | TypeScript intro, type annotations, primitives, `unknown`, `void`, `never`, typed arrays, interview questions |
| `chapter_24_Typescript_Interfaces` | Interfaces, optional/`readonly` props, method and function interfaces, `extends`, `implements` on classes |
| `chapter_25_Typescript_Enum` | String/numeric enums, enum declaration merging, enums as function params, `switch` on enums |
| `chapter_26_Typescript_Generics` | Generic functions, generic classes, generic interfaces, typed API response wrappers |
| `chapter_27_Private_Public_Protected` | `public` / `private` / `protected` modifiers, `readonly` class fields, abstract classes, Page Object Model |
| `chapter_28_TypeAssertion_Override` | Type assertions, `override`, union types, tuples, type aliases, utility types, `!` and `as const` |
| `chapter_29_Playwright` | TypeScript Playwright Test project: multi-browser config, title checks, GitHub Actions workflow |

## Chapter 10 — Arrays

| File | What it covers |
| --- | --- |
| `78_Arrays.js` | What an array is and why we use it |
| `79_WaysToCreateArray.js` | Different ways to create arrays |
| `80_Access_Array.js` | Accessing elements by index |
| `81_Add_Remove_Array.js` | Adding and removing elements (`push`, `pop`, `shift`, `unshift`) |
| `82_Splice_Array.js` | `splice()` — add/remove at any position |
| `83_Real_Example.js` | Real-world usage examples |
| `84_Search_Array.js` | Searching (`indexOf`, `includes`, `find`) |
| `85_Iterate_Over_Array.js` | Iteration with `for`, `for...of`, `forEach`, `for...in`, `entries()` |
| `86_Transform_Array.js` | `map()`, `filter()`, `reduce()`, `flat()` |
| `87_Array_Sort.js` | Sorting arrays |
| `88_Array_Slicing.js` | `slice()` for copying/extracting |
| `89_Arry_SpliceVsSlice.js` | `splice()` vs `slice()` side by side |
| `90_Array_Concat.js` | Concatenating arrays |
| `91_Checking_Array.js` | `Array.isArray()`, `every()`, `some()` — with a Playwright-style API status check example |

## Chapter 11 — Functions

| File | What it covers |
| --- | --- |
| `92_Functions.js` | Defining and calling a function |
| `93_Type1_Fn_NoReturnTypeNoArguments.js` | No return value, no parameters |
| `94_Type2_Fn_NoReturnTypeWithParameters.js` | No return value, with parameters |
| `95_Type3_Fn_WithReturnTypeNoParameters.js` | Return value, no parameters |
| `96_Type4_Fn_WithReturnTypeWithParameters.js` | Return value, with parameters |
| `97_TemplateLiteral.js` | Template literals inside functions |
| `98_Function_Expression.js` | Function expressions vs declarations |
| `99_Arrow_Function.js` | Arrow function basics |
| `100_Arrow_Function_MultiLine.js` | Multi-line arrow functions |
| `101_Arrow_Fn_Real.js` | Declaration vs expression vs arrow with a status-code check |
| `Function_Types_ELI5.html` | ELI5 comparison table of the three function styles |
| `102_IIFE.js` | Immediately Invoked Function Expressions |
| `103_Default_Parameters_Fn.js` | Default parameters |
| `104_IQ.js` | Interview question: function with parameters and return |
| `105_Rest_Parameters_Fn.js` | Rest parameters (`...args`) |
| `106_Spread_Arguments_Fn.js` | Spread arguments |
| `107_IQ.js` | Interview question: status code classifier |
| `108_Spread_Fn_IQ.js` | Interview question: spread into a function call |
| `109_Scope_Fn_IQ.js` | Global vs local scope |
| `110_IQ.js` | Nested scope interview question |
| `111_Closure.js` | Closures |
| `112_Closure.js` | Closure counter with `increment` / `decrement` / `get` |
| `113_Real_Ex_Closure.js` | Real-world closure: retry tracker |
| `114_Higher-Order Function.js` | Higher-order functions (passing a function as an argument) |

## Chapter 12 — Strings

| File | What it covers |
| --- | --- |
| `115_String.js` | Single/double quotes and template literals |
| `116_String_Properties.js` | `length`, access by index, `charAt` |
| `117_Search_String.js` | `includes`, `startsWith`, `endsWith` and more |
| `118_Substring.js` | `slice()` vs `substring()` |
| `119_Transform_String.js` | `trim`, `toUpperCase`, `toLowerCase` and more |
| `120_String_Conversion.js` | `toString`, `Number`, `parseInt`, `parseFloat` |
| `Task1_Palindrome_String.js` | Palindrome check |
| `Task2_Anagram_String.js` | Anagram check |
| `Task3_String.js` | Slug builder using trim, lowercase and regex |
| `Task4_String.js` | Identifier name validator (rules + reserved words) |
| `Task5_String.js` | Keyword lookup with normalized input |
| `String_Cheatsheet.md` | String methods cheatsheet |
| `Prompt_Result_show_me_to_html skill.html` | HTML output generated by the show-me skill |

## Chapter 13 — Objects

| File | What it covers |
| --- | --- |
| `121_Objects.js` | Creating objects; JSON vs JS object keys |
| `122_Object_Copy_Ref.js` | Accessing properties; copy by reference |
| `123_Object_Equality.js` | Object equality (`===` compares references) |
| `124_Objects_Real.js` | Add/update/delete keys on a config object |
| `125_Primitive_Ref.js` | Primitive vs reference types |
| `126_JSONVsJSObject.js` | JSON vs JavaScript object |
| `127_IQ.js` | Interview question: dot, bracket and dynamic property access |
| `128_PropertyDescriptor.js` | Property descriptors (`writable`, `enumerable`, `configurable`) |
| `129_Function_Inside_Object.js` | Methods inside objects and `this` |
| `130_Object_Destructuring.js` | Object destructuring |
| `131_Spread_Object.js` | Spread operator with objects |
| `132_IQ.js` | Interview question: `Object.keys`, `values`, `entries` |
| `133_Objects_Real.js` | Real-world test config with env variables (`dotenv`) |
| `133_Objects_Real_Explanation.md` | Explanation of the `parseInt(process.env.X \|\| '3', 10)` pattern |
| `134_Object_Let_Const.js` | Objects with `let` vs `const`: mutation vs reassignment |

## Chapter 14 — 2D Arrays

| File | What it covers |
| --- | --- |
| `135_2D_Array.js` | 1D vs 2D array; iterating a grid with nested loops |
| `136_IQ.js` | Interview question: matrix size, rows/cols, grid access |
| `137_Real_Ex.js` | Real-world test-result matrix: counts, pass/fail, status codes |
| `138_2DArray.js` | Row sums with `map`/`reduce`; left and right diagonal sums |
| `139_IQ_TrianglePattern.js` | Star triangle and number triangle patterns |
| `140_IQ_ReverseTrianglePattern.js` | Reverse (inverted) star triangle |
| `141_IQ_PyramidPattern.js` | Star pyramid pattern |
| `testdata.csv` | Sample login test data (username, password, expected result) |

## Chapter 15 — Callbacks

| File | What it covers |
| --- | --- |
| `142_CallBack.js` | Callback basics: named, anonymous and arrow function callbacks |
| `143_Playwright_CB.js` | How Playwright's `test(title, fn)` uses a callback |
| `144_CallBack_Ex2.js` | Café order example: passing data into the callback |
| `145_Synchronous_CB.js` | Synchronous callback with `forEach` |
| `146_Asynchronous_CBFn.js` | Asynchronous callback with `setTimeout` |
| `147_Asynchronous_CB.js` | Multiple async callbacks and execution order |
| `148_CallBack_Hell.js` | Callback hell: dependent login steps (browser, login page, credentials) |
| `149_CB_Hell.js` | Pyramid of Doom: 22 nested async steps |
| `150_CallBack_WithParameters.js` | Callbacks with parameters; sync callback with `forEach` |
| `151_CallBack_ReturnType.js` | Callback that returns a value (`calculate(a, b, operation)`) |

## Chapter 16 — Promises

| File | What it covers |
| --- | --- |
| `152_Promise.js` | Promise basics: `resolve`, `reject`, `then`, `catch` |
| `153_ApiRealExample_Resolve.js` | API response example: resolved promise |
| `154_ApiRealExample_Reject.js` | API response example: rejected promise (`500 Error`) |
| `155_Finally.js` | `finally()` — runs on success and failure |
| `156_Promise_Resolves_CallbackHell.js` | Promise chaining to flatten callback hell |
| `157_Promise_All.js` | `Promise.all` health-check example |
| `158_Promise_IQ.js` | Promise interview questions |
| `Promise_all_allSettled.md` | Notes: `Promise.all` vs `Promise.allSettled` |

## Chapter 17 — Async / Await

| File | What it covers |
| --- | --- |
| `159_Async.js` | `async` function with `try/catch/finally` and a rejected promise |
| `160_Async_P2.js` | `await` on a promise-returning function; link to Playwright's `page.goto()` |
| `161_PyramidOfDomResolved.js` | Pyramid of Doom rewritten with `async/await` |
| `162_Async_Ex.js` | `await` example with Playwright equivalent |
| `163_Async_Await_Parallel.js` | Parallel service calls with `await Promise.all` |
| `164_Async_Await_Sequential.js` | Sequential awaits with timing, compared to parallel |
| `165_IQ.js` | Async/await interview questions |

## Chapter 18 — Export / Import

| File | What it covers |
| --- | --- |
| `166_testutils.js`, `166_Export_Import.js` | Named export of a constant and function, imported in another file |
| `167_utils.js`, `167_Export_Import_Utils.js` | Importing from multiple modules, renaming clashing names with `as` |
| `168_DefaultLogger.js`, `168_Default_Export_Import.js` | Default export plus named export, imported together |
| `DefaultVsNamedExport.md` | Notes: default vs named export, why they are needed, when to use which |

## Chapter 18 — Playwright Basics

| File | What it covers |
| --- | --- |
| `playwright.config.ts` | Playwright Test config (Chrome, Edge, Firefox and WebKit projects, reporter, `headless: false` headed mode) |
| `tsconfig.json` | TypeScript config for the Playwright project |
| `tests/example.spec.ts` | Default Playwright example tests (title, get-started link) |
| `tests/sample.spec.ts` | First test: verify page title on QAKart |
| `tests/codegen.spec.ts` | Test recorded with `playwright codegen` (login flow on QAKart) |
| `gmail.pdf`, `google.pdf` | PDF outputs generated from pages |

Run: `cd chapter_18_Playwright_Basics && npm install && npx playwright test`

## Chapter 19 — Class & Object

| File | What it covers |
| --- | --- |
| `169_Class_Object.js` | Defining a class, creating objects, constructor call |
| `170_ParameterizedConstructor.js` | Constructor with parameters (attributes + behaviour) |
| `171_Real_Usage.js` | Real-world usage: test case class |
| `172_IQ.js` | Interview-style example (Browser class) |
| `173_Public_Private.js` | Public fields vs private `#` fields |
| `174_Static.js`, `175_Static.js` | `static` properties/methods, accessed on the class |

## Chapter 20 — Encapsulation

| File | What it covers |
| --- | --- |
| `176_Encap.js` | Private `#balance` with `deposit` / `getBalance`; last line deliberately accesses `#balance` outside the class (`SyntaxError`) |
| `177_RealExample.js` | Getters and setters for private fields (parent/child example) |
| `178_Encap_Car.js` | Private `#engine` with getter and setter |
| `179_Encap_Bank.js` | Guarded setter: only a cashier can change the balance |
| `IQ/Ex1.js` | Interview question: constructor and instance method |
| `IQ/Ex2.js` | Interview question: default constructor parameters |
| `IQ/Ex3.js` | Interview question: separate instances, same method |
| `IQ/Ex4.js` | Interview question: method chaining by returning `this` |
| `IQ/Ex5.js` | Interview question: private token with masked output |

## Chapter 21 — Inheritance

| File | What it covers |
| --- | --- |
| `180_Single_Inheritance.js` | `LoginPage` inherits `open` / `close` from `BasePage` |
| `181_Single_Inheritance.js` | Calling the parent constructor with `super()`, adding child fields and methods |
| `182_Multiple_Inheritance.js` | Multiple inheritance is not supported: a class can extend only one class |
| `183_Multi_Level_Inheritance.js` | Multi-level chain: `BasePage` > `AuthPage` > `AdminPage` |
| `184_Hierarchial_Inheritance.js` | Hierarchical inheritance: two children of one parent |

## Chapter 22 — Polymorphism

| File | What it covers |
| --- | --- |
| `185_Method_Overriding.js` | Child class overrides the parent's `setup()` |
| `186_IQ.js` | Interview question: extending parent behaviour with `super.setup()` / `super.teardown()` |
| `187_IQ.js` | Interview question: same `execute()` call on unit, API and E2E test objects |
| `188_Real_PageObjectModel.js` | Page Object Model: each page overrides `verify()` |

## Chapter 23 — TypeScript Basics

| File | What it covers |
| --- | --- |
| `189_Welcome.js` / `190_Welcome.ts` | First TypeScript file: typed variable and function, compared with JS |
| `191_TS_Part1.ts` | Typed function parameter, `void` return |
| `192_TS_Part2.ts` | Primitive types: string, number, boolean, null, undefined |
| `193_TS_Part3.ts` | `unknown` with `typeof` narrowing, typed return values |
| `194_TS_Part4.ts` | `never` return type for functions that throw |
| `195_IQ.ts` | Interview question: typed helpers (`buildEndpoint`, `isSuccessCode`) |
| `196_IQ.ts` | Interview question: typed array, filter failed status codes |

## Chapter 24 — TypeScript Interfaces

| File | What it covers |
| --- | --- |
| `197_Interfaces.ts` | Basic interface describing a test case |
| `198_InterfaceWithOptionalProp.ts` | Optional properties with `?` |
| `199_InterfaceWithReadOnlyProp.ts` | `readonly` property on an API response |
| `200_InterfaceWithReadOnlyProp.ts` | `readonly` coordinates on a `Point` |
| `201_InterfacesWithMethods.ts` | Interface with method signatures |
| `202_Hooks.ts` | Function-type interface for before/after hooks |
| `203_BugReport.ts` | Interface with a string array property |
| `204_TestConfig.ts` | Config interface with optional timeout/retries |
| `205_RealExample.ts` | Interface inheritance with `extends` (page objects) |
| `206_Class_Interface.ts` | Class implementing an interface with `implements` |

## Chapter 25 — TypeScript Enums

| File | What it covers |
| --- | --- |
| `207_Enum.ts` | String enum for test status |
| `208_Enum.ts` | Numeric enum (auto-indexed) and string enums for severity/environment |
| `209_Enum_Functions.ts` | Enum as function parameter type (HTTP methods) |
| `210_Enum.ts` | `switch` over an enum to launch browsers |

## Chapter 26 — TypeScript Generics

| File | What it covers |
| --- | --- |
| `211_Generic_Fn.ts` | Why generics: a type variable `<T>` on a function |
| `212_Generic_Fn.ts` | Generic array function returning the first element, `!` non-null assertion |
| `213_Generic_Class.ts` | Generic class `TestDataStorage<T>` for status codes and test names |
| `214_Generic_Fn_API.ts` | Generic API response wrapper with an inline return type |
| `215_Generic_Interface.ts` | Generic interface `APIResponse<T>` |

## Chapter 27 — Public / Private / Protected

| File | What it covers |
| --- | --- |
| `216_Public_Private_Protected.ts` | Access modifiers on an API client and its subclass |
| `217_PageObjectModel.ts` | `protected` members in a Page Object Model base class |
| `218_Readonly.ts` | `readonly` class fields on a Playwright-style config |
| `219_Abstract_Class.ts` | Abstract class and methods; passing constructor arguments to the base |

## Chapter 28 — Type Assertion, Override and More Types

| File | What it covers |
| --- | --- |
| `220_TypeAssertion.ts` | Asserting an `unknown` API response to an interface with `as` |
| `221_TypeAssertion.ts` | Type assertion on a UI element object |
| `222_Override.ts` | `override` keyword on `setUp` / `tearDown` in test classes |
| `223_IQ.ts` | Interview question: `override` with `super.home()` |
| `224_Union_Type.ts` | Union type `string \| number` |
| `225_Tuple.ts` | Union-typed array vs tuple |
| `226_Type_Aliases.ts` | `type` aliases for literal unions, objects, functions and tuples |
| `227_Utility_Type.ts` | `Partial`, `Pick`, `Omit`, `Readonly`, `Required`, `Record` |
| `228_Non_Null_Assertion.ts` | Definite assignment assertion (`name!`) on a class field |
| `229_As_Const.ts` | `as const` for read-only objects and arrays |

## Chapter 29 — Playwright

| File | What it covers |
| --- | --- |
| `playwright.config.ts` | Playwright Test config (Chromium, Firefox and WebKit projects, HTML reporter, trace on first retry) |
| `tsconfig.json` | TypeScript config for the Playwright project |
| `tests/example.spec.ts` | Default Playwright example tests (title, get-started link) |
| `tests/example1.spec.ts` | Verify the page title on QAKart |
| `../.github/workflows/playwright.yml` | GitHub Actions workflow at the repository root: runs these tests on pushes and pull requests to `main` |

Run: `cd chapter_29_Playwright && npm install && npx playwright install && npx playwright test --headed`

## Notes

- Files are numbered in learning order across the whole repository.
- Many examples use QA/testing scenarios (API status codes, test suites, retries) to make the
  concepts practical.
