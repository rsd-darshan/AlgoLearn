export const stepHighlight = {
  // Source viewer — active line
  line: "border-l-blue-500 bg-blue-500/10",
  lineMarker: "text-blue-500",
  lineNum: "font-semibold text-foreground tabular-nums",

  // Array / scalar cells — changed value
  cell: "border-blue-500 bg-blue-500/20 text-blue-900 dark:text-blue-100",
  cellIndex: "font-semibold text-blue-600 dark:text-blue-400",

  // Scalar variable card — changed
  scalar: "border-blue-500 bg-blue-500/15 text-blue-900 dark:text-blue-100",
} as const;
