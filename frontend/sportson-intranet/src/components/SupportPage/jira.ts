export type JiraDescriptionNode = {
  type: string;
  text?: string;
  content?: JiraDescriptionNode[];
};

export function getTextFromJiraDescription(
  description?: {
    type: string;
    version: number;
    content?: JiraDescriptionNode[];
  } | null,
): string {
  if (!description?.content) return "";

  const extract = (nodes: JiraDescriptionNode[]): string =>
    nodes
      .map((node) => {
        if (node.text) return node.text;
        if (node.content) return extract(node.content);
        return "";
      })
      .join(" ");

  return extract(description.content).trim();
}
