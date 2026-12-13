export function siteOrigin(value) {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.href !== url.origin + "/" ||
      url.username || url.password || url.hostname === "localhost") {
    throw Error("SITE_URL cần là tên miền HTTPS gốc, không chứa đường dẫn, tham số hoặc tài khoản.");
  }
  return url.origin;
}
