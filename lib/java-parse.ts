export interface JavaParam {
  name: string;
  type: string;
  placeholder: string;
}

const METHOD_SIG =
  /(?:public|private|protected)?\s*(?:static\s+)?[\w\[\]<>,\s]+?\s+(\w+)\s*\(([^)]*)\)/g;

/** Returns params of the solution method (skips main), or []. */
export function parseMethodParams(source: string): JavaParam[] {
  const solution = source.match(/\bclass\s+Solution\b[\s\S]*/)?.[0];
  if (solution) {
    const fromSolution = firstCallableParams(solution);
    if (fromSolution.length) return fromSolution;
  }
  return firstCallableParams(source);
}

function firstCallableParams(block: string): JavaParam[] {
  for (const sig of block.matchAll(METHOD_SIG)) {
    const name = sig[1];
    if (name === "main") continue;
    const params = parseParamList(sig[2]);
    if (params.length) return params;
  }
  return [];
}

function parseParamList(paramStr: string): JavaParam[] {
  const trimmed = paramStr.trim();
  if (!trimmed) return [];

  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  for (const c of trimmed) {
    if (c === "<") depth++;
    else if (c === ">") depth--;
    if (c === "," && depth === 0) {
      parts.push(cur.trim());
      cur = "";
    } else {
      cur += c;
    }
  }
  if (cur.trim()) parts.push(cur.trim());

  return parts.map((p) => {
    const tokens = p.trim().split(/\s+/);
    const name = tokens[tokens.length - 1];
    const type = tokens.slice(0, -1).join(" ");
    return { name, type, placeholder: placeholderFor(type) };
  });
}

function placeholderFor(type: string): string {
  const t = type.replace(/\s+/g, "");
  switch (t) {
    // primitives
    case "int":
    case "long":
      return "0";
    case "double":
    case "float":
      return "0.0";
    case "boolean":
      return "true";
    case "char":
      return "a";
    case "String":
      return "hello";
    // 1-D arrays
    case "int[]":
    case "long[]":
      return "[1,2,3,4]";
    case "double[]":
    case "float[]":
      return "[1.0,2.0,3.0]";
    case "boolean[]":
      return "[true,false,true]";
    case "char[]":
      return '["a","b","c"]';
    case "String[]":
      return '["a","b","c"]';
    // 2-D arrays
    case "int[][]":
      return "[[1,2,3],[4,5,6],[7,8,9]]";
    case "boolean[][]":
      return "[[true,false],[false,true]]";
    case "char[][]":
      return '[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],[  "8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]';
    // collections
    case "List<Integer>":
    case "List<Long>":
      return "[1,2,3,4,5]";
    case "List<String>":
      return '["cat","dog","bird"]';
    case "List<List<Integer>>":
    case "List<List<Long>>":
      return "[[1,2],[3,4],[5,6]]";
    // custom DSA nodes — placeholder is an int-array for the builder helper
    case "ListNode":
      return "[1,2,3,4,5]";
    case "TreeNode":
      return "[4,2,7,1,3,6,9]";
    default:
      return "";
  }
}
