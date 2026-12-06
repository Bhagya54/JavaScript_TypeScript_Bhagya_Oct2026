import { BASE_URL as var_utils, formatUpperCaseString } from "./167_utils.js";
import { BASE_URL as var_testutils, formatTestName as ft} from "./166_testutils.js";

console.log("From utils.js:", var_utils)
console.log("From utils.js", formatUpperCaseString("hello"))

console.log("From testutils.js:", var_testutils)
console.log("From testutils.js:", ft("login test"))