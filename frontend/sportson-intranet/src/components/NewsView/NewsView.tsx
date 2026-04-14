import { useState } from "react";
import { mockNews } from "../NewsCard/mockNews";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";
import NewsDetailView from "../NewsDetailView/NewsDetailView";

const NewsView = () => {
  const [newsList, setNewsList] = useState(mockNews);
  const [selectedNewsIndex, setSelectedNewsIndex] = useState<number | null>(
    null,
  );

  const toggleRead = (id: number) => {
    setNewsList((currentNewsList) =>
      currentNewsList.map((newsItem) =>
        newsItem.id === id
          ? { ...newsItem, isRead: !newsItem.isRead }
          : newsItem,
      ),
    );
  };

  const openSelectedNews = (index: number) => {
    setSelectedNewsIndex(index);
  };

  const closeNewsModal = () => {
    setSelectedNewsIndex(null);
  };

  const selectedNews =
    selectedNewsIndex !== null ? newsList[selectedNewsIndex] : undefined;

  const goToPreviousNews = () => {
    setSelectedNewsIndex((currentIndex) => {
      if (currentIndex === null || currentIndex === 0) {
        return currentIndex;
      }
      return currentIndex - 1;
    });
  };

  const goToNextNews = () => {
    setSelectedNewsIndex((currentIndex) => {
      if (currentIndex === null || currentIndex === newsList.length - 1) {
        return currentIndex;
      }
      return currentIndex + 1;
    });
  };

  const isFirstNews = selectedNewsIndex === 0;
  const isLastNews = selectedNewsIndex === newsList.length - 1;

  return (
    <>
      <div>
        <h3 className="news-title">Nyhetsflöde</h3>

        <ul className="news-list">
          {newsList.map((newsItem, index) => (
            <li key={newsItem.id} className="news-list-item">
              <NewsCard
                news={newsItem}
                onToggleRead={toggleRead}
                openNewsDetailView={() => openSelectedNews(index)}
              />
            </li>
          ))}
        </ul>
        {selectedNews && (
          <NewsDetailView
            selectedNews={selectedNews}
            onClose={closeNewsModal}
            onPrevious={goToPreviousNews}
            onNext={goToNextNews}
            isFirstNews={isFirstNews}
            isLastNews={isLastNews}
          />
        )}
      </div>
    </>
  );
};

export default NewsView;
