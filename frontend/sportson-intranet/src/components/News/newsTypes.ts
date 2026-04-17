export type NewsItem = {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  department: string;
  isRead: boolean;
  imageUrl?: string | null;
};

export type PagedNewsResponse = {
  items: NewsItem[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};
