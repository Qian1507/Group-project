import { useEffect, useState } from "react";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";
import NewsDetailView from "../NewsDetailView/NewsDetailView";
import type { NewsItem, PagedNewsResponse } from "../News/newsTypes";
import NewsFilter from "../NewsFilter/NewsFilter";

const NewsView = () => {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);
  const [selectedNewsIndex, setSelectedNewsIndex] = useState<number | null>(
    null,
  );
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [departments, setDepartments] = useState<string[]>([]);

  console.log("departments state:", departments);

  useEffect(() => {
    const getDepartments = async () => {
      try {
        const res = await fetch("/api/news/departments");

        if (!res.ok) {
          throw new Error(`Failed to fetch departments: ${res.status}`);
        }

        const data: string[] = await res.json();

        console.log("departments from backend:", data);

        setDepartments(data);
      } catch (error) {
        console.log("Error fetching departments", error);
        setDepartments([]);
      }
    };
    getDepartments();
  }, []);

  useEffect(() => {
    const getNews = async () => {
      try {
        const query = selectedDepartment
          ? `/api/news?page=${page}&pageSize=5&department=${encodeURIComponent(selectedDepartment)}`
          : `/api/news?page=${page}&pageSize=5`;

        const res = await fetch(query);

        if (!res.ok) {
          throw new Error(`Failed to fetch news: ${res.status}`);
        }

        const data: PagedNewsResponse = await res.json();

        setNewsItems(data.items);
        setHasNextPage(data.hasNextPage);
        setHasPreviousPage(data.hasPreviousPage);
      } catch (error) {
        console.log("Error fetching news", error);
        setNewsItems([]);
        setHasNextPage(false);
        setHasPreviousPage(false);
      }
    };
    getNews();
  }, [page, selectedDepartment]);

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
        <NewsFilter
          selectedDepartment={selectedDepartment}
          departments={departments}
          onSelectedDepartment={(department) => {
            setSelectedDepartment(department);
            setPage(1);
            setSelectedNewsIndex(null);
          }}
        />
        {newsItems.length === 0 ? (
          <p className="empty-filter-message">
            Inga nyheter hittades för valt filter
          </p>
        ) : (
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
        )}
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
