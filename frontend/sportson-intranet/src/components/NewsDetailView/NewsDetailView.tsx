import { createPortal } from "react-dom";
import type { NewsItem } from "../News/newsTypes";
import "./NewsDetailView.css";
import { useEffect } from "react";

type Props = {
  selectedNews: NewsItem;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  isFirstNews: boolean;
  isLastNews: boolean;
};

const NewsDetailView = ({
  selectedNews,
  onClose,
  onPrevious,
  onNext,
  isFirstNews,
  isLastNews,
}: Props) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return createPortal(
    <div className="news-detail-container" data-testid="news-detail-modal">
      <div className="content-container">
        <div className="news-detail-img-container">
          <button
            className="close-details-button"
            onClick={onClose}
            aria-label="Stäng nyhet"
          >
            Stäng
          </button>
          <div className="navigate-button-container">
            <button
              className="navigate-button"
              onClick={onPrevious}
              disabled={isFirstNews}
              aria-label="Föregående nyhet"
            >
              {"<"}
            </button>
            <button
              className="navigate-button"
              onClick={onNext}
              disabled={isLastNews}
              aria-label="Nästa nyhet"
            >
              {">"}
            </button>
          </div>
          {selectedNews.imageUrl && (
            <img
              src={selectedNews.imageUrl}
              alt="news image"
              className="news-detail-image"
            />
          )}
        </div>
        <div className="news-detail-text-container">
          <h3 data-testid="news-detail-title">{selectedNews.title}</h3>
          <p className="p-text-container" data-testid="news-detail-content">
            {selectedNews.content}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default NewsDetailView;
