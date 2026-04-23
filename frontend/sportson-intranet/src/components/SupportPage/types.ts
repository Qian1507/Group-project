export type SupportResponse = {
  issues: SupportIssue[];
  isLast: boolean;
};

export type JiraDescriptionNode = {
  type: string;
  text?: string;
  content?: JiraDescriptionNode[];
};

export type SupportIssue = {
  id: string;
  key: string;
  self: string;
  fields: {
    summary: string;
    description?: {
      type: string;
      version: number;
      content?: JiraDescriptionNode[];
    } | null;
    status: {
      name: string;
      id: string;
      iconUrl: string;
      description: string;
      statusCategory: {
        id: number;
        key: string;
        colorName: string;
        name: string;
      };
    };
  };
};
