export type JiraDescriptionNode = {
  type: string;
  text?: string;
  content?: JiraDescriptionNode[];
};

export type JiraDescription = {
  type: string;
  version: number;
  content?: JiraDescriptionNode[];
} | null;

export type JiraDepartment = {
  id: string;
  name: string;
  avatarUrl: string;
  isVisible: boolean;
  isVerified: boolean;
  title: string;
  isShared: boolean;
} | null;

export type SupportIssue = {
  id: string;
  key: string;
  fields: {
    summary: string;
    description: JiraDescription;
    customfield_10001: JiraDepartment;
    status: {
      self: string;
      description: string;
      iconUrl: string;
      name: string;
      id: string;
      statusCategory: {
        self: string;
        id: number;
        key: string;
        colorName: string;
        name: string;
      };
    };
  };
};

export type SupportResponse = {
  issues: SupportIssue[];
  isLast: boolean;
};
