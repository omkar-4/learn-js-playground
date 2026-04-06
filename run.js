// 1. Lexer      → breaks code into tokens
// 2. Parser     → builds a tree from tokens
// 3. Evaluator  → executes the tree

// --- lexer ---

function lexer(input) {
  let stringified_input = input.toString();

  let tokens = [];
  let current = "";
  let isString = false;

  for (let char of stringified_input) {
    if ((char >= "a" && char <= "z") || (char >= "A" && char <= "Z") || char === "_" || char === "$") {
      if (current[0] >= "0" && current[0] <= "9") {
        tokens.push(current);
        let err = new Error("Invalid token: " + current + char);
        err.tokens = tokens;
        throw err;
      } else current += char;
    } else if (char >= "0" && char <= "9") current += char;
    else {
      if (current !== "" && !isString && char !== '"') {
        tokens.push(current);
        current = "";
      }
      if (char !== " " && char !== '"') {
        if (isString) {
          tokens.push(current);
          let err = new Error(`String not closed at ${current}`);
          err.tokens = tokens;
          throw err;
        }
        tokens.push(char);
      } else if (char === '"') {
        if (!isString) {
          isString = true;
          current += char;
          continue;
        } else if (isString) {
          current += char;
          tokens.push(current);
          current = "";
          isString = false;
          continue;
        }
      } else if (char === " " && isString) current += char;
    }
  }
  if (isString) {
    let err = new Error(`String not closed at ${current}`);
    err.tokens = tokens;
    throw err;
  }
  return tokens;
}

try {
  let tokens = lexer('let x = 5; let amygdela = "helleo"; var x = "123ass"; const 123a = 55;');
  console.log(JSON.stringify(tokens));
} catch (e) {
  console.log("Tokens so far:", JSON.stringify(e.tokens));
  console.error("\x1b[31mError: ", e.message, "\x1b[0m");
}
