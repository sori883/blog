declare module "virtual:writes" {
  const entries: import("./write/content").WriteEntry[];
  export default entries;
}
