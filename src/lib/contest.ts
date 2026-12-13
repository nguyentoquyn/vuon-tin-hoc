export const CONTEST_TRACK = "Bồi dưỡng · HSG/ICPC";
export const CONTEST_FILTER = "hsg-icpc";

export function contestLibraryUrl(grade: number | "thpt" = "thpt") {
  const params = new URLSearchParams({ grade: String(grade), track: CONTEST_FILTER });
  return `/thu-vien/?${params}`;
}
