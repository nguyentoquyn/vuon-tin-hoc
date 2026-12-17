// Only published lesson blocks can be launched. URL fragments carry an ID, never SQL.
export function lessonSql(body = "") {
  return [...body.matchAll(/^```sql[ \t]*\r?\n([\s\S]*?)^```[ \t]*\r?$/gim)]
    .map(match => match[1].trim()).join("\n\n");
}
export const libraryLesson = "a6-g11-sql-truy-van-theo-cau-hoi";
