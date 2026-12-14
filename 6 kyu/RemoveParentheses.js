// In this kata you are given a string for example:

// "example(unwanted thing)example"
// Your task is to remove everything inside the parentheses as well as the parentheses themselves.

// The example above would return:

// "exampleexample"

function removeParentheses(s) {
  let result = "";
  let depth = 0;

  for (const char of s) {
    if (char === "(") {
      depth++;
    } else if (char === ")") {
      depth--;
    } else if (depth === 0) {
      result += char;
    }
  }

  return result;
}

console.log(removeParentheses("example(unwanted thing)example"));
// removeParentheses("example (unwanted thing) example");
// removeParentheses("a (bc d)e");
// removeParentheses("a(b(c))")
// removeParentheses("hello example (words(more words) here) something")
// removeParentheses("(first group) (second group) (third group)")
