import { useState } from "react";
import { mockNews } from "../NewsCard/mockNews";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";

const NewsView = () => {
  const [newsList, setNewsList] = useState(mockNews);

  const toggleRead = (id: number) => {
    setNewsList((currentNewsList) =>
      currentNewsList.map((newsItem) =>
        newsItem.id === id
          ? { ...newsItem, isRead: !newsItem.isRead }
          : newsItem,
      ),
    );
  };

  return (
    <>
      <div>
        <h3 className="news-title">Nyhetsflöde</h3>

        <ul className="news-list">
          {newsList.map((newsItem) => (
            <li key={newsItem.id} className="news-list-item">
              <NewsCard news={newsItem} onToggleRead={toggleRead} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default NewsView;
