import { defineMdastPlugin } from "satteri";

const SCRIPT_TAG = /<script[\s>]/;

export default defineMdastPlugin({
  name: "svelte-fence",
  code(node, ctx) {
    const isJavascript = node.lang === "javascript" || node.lang === "js";
    if (isJavascript && SCRIPT_TAG.test(node.value)) {
      ctx.replaceNode(node, { ...node, lang: "svelte" });
    }
  },
});
