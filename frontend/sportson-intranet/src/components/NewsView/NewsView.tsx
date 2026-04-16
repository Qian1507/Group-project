import { useEffect, useState } from "react";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";
import NewsDetailView from "../NewsDetailView/NewsDetailView";
import type { NewsItem, PagedNewsResponse } from "../News/newsTypes";

const NewsView = () => {
  // const [newsList, setNewsList] = useState(mockNews);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);
  const [selectedNewsIndex, setSelectedNewsIndex] = useState<number | null>(
    null,
  );

  const getNews = async (pageNumber: number) => {
    const res = await fetch(`/api/news?page=${pageNumber}&pageSize=5`);
    const data: PagedNewsResponse = await res.json();

    setNewsItems(data.items);
    setHasNextPage(data.hasNextPage);
    setHasPreviousPage(data.hasPreviousPage);
  };

  useEffect(() => {
    getNews(page);
  }, [page]);

  const toggleRead = (id: string) => {
    setNewsItems((currentNewsItem) =>
      currentNewsItem.map((newsItem) =>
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
    selectedNewsIndex !== null ? newsItems[selectedNewsIndex] : undefined;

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
      if (currentIndex === null || currentIndex === newsItems.length - 1) {
        return currentIndex;
      }
      return currentIndex + 1;
    });
  };

  const goToNextPage = () => {
    if (hasNextPage) {
      setPage((currentPage) => currentPage + 1);
      setSelectedNewsIndex(null);
    }
  };

  const goToPreviousPage = () => {
    if (hasPreviousPage) {
      setPage((currentPage) => currentPage - 1);
      setSelectedNewsIndex(null);
    }
  };

  const isFirstNews = selectedNewsIndex === 0;
  const isLastNews = selectedNewsIndex === newsItems.length - 1;

  return (
    <>
      <div className="news-view-container">
        <h3 className="news-title">Nyhetsflöde</h3>

        <ul className="news-list">
          {newsItems.map((newsItem, index) => (
            <li key={newsItem.id} className="news-list-item">
              <NewsCard
                news={newsItem}
                onToggleRead={toggleRead}
                openNewsDetailView={() => openSelectedNews(index)}
              />
            </li>
          ))}
        </ul>
        <div className="pagination-button-container">
          <button
            className="pagination-button"
            onClick={goToPreviousPage}
            disabled={!hasPreviousPage}
          >
            Föregående
          </button>
          <button
            className="pagination-button"
            onClick={goToNextPage}
            disabled={!hasNextPage}
          >
            Nästa
          </button>
        </div>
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
