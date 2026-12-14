import rehypeHighlight from "rehype-highlight";
import createMDX from "@next/mdx";
const withMDX = createMDX({ options: { rehypePlugins: [rehypeHighlight] } });
export default withMDX({
  output: "export",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { unoptimized: true },
});
