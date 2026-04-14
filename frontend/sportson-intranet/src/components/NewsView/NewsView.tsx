import { useState } from "react";
import { mockNews } from "../NewsCard/mockNews";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";
import NewsDetailView from "../NewsDetailView/NewsDetailView";
import type { NewsItem } from "../News/newsTypes";

const NewsView = () => {
  const [newsList, setNewsList] = useState(mockNews);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const toggleRead = (id: number) => {
    setNewsList((currentNewsList) =>
      currentNewsList.map((newsItem) =>
        newsItem.id === id
          ? { ...newsItem, isRead: !newsItem.isRead }
          : newsItem,
      ),
    );
  };

  const openSelectedNews = (news: NewsItem) => {
    setSelectedNews(news);
  };

  const closeNewsModal = () => {
    setSelectedNews(null);
  };

  return (
    <>
      <div>
        <h3 className="news-title">Nyhetsflöde</h3>

        <ul className="news-list">
          {newsList.map((newsItem) => (
            <li key={newsItem.id} className="news-list-item">
              <NewsCard
                news={newsItem}
                onToggleRead={toggleRead}
                openNewsDetailView={openSelectedNews}
              />
            </li>
          ))}
        </ul>
        {selectedNews && (
          <NewsDetailView
            selectedNews={selectedNews}
            onClose={closeNewsModal}
          />
        )}
      </div>
    </>
  );
};

export default NewsView;
