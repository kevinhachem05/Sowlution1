function isValidBrackets(string) {

  let length = string.length;
  const stack = {};
  let stackIndex = 0;
  const pairs = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  
  for (let i = 0; i < length; i++) {
    const char = string[i];
    
    if (char === '(' || char === '{' || char === '[') {
      stack[stackIndex] = char;
      stackIndex++;
    } else if (char === ')' || char === '}' || char === ']') {
      if (stackIndex === 0 || stack[stackIndex - 1] !== pairs[char]) {
        return false;
      }
      stackIndex--;
    }
  }
  
  return stackIndex === 0;
}

console.log(isValidBrackets("()[]{}"));           
console.log(isValidBrackets("([{}])"));         
console.log(isValidBrackets("("));               
console.log(isValidBrackets("[(])"));
console.log(isValidBrackets("vhjgkjb"));           