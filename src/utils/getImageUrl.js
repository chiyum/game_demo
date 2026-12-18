// Vite 6 的動態 URL 只展開單層路徑，明確收集所有品牌的巢狀圖片。
const images = import.meta.glob("../assets/images/**/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getImageUrl = (router) => {
  const path = `../assets/images/${router}`;
  return new URL(images[path] ?? path, import.meta.url).href;
};

export default getImageUrl;
