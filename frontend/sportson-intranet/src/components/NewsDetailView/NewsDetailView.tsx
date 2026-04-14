import { createPortal } from "react-dom";
import type { NewsItem } from "../News/newsTypes";
import "./NewsDetailView.css";
import { useEffect } from "react";

type Props = {
  selectedNews: NewsItem;
  onClose: () => void;
};

const NewsDetailView = ({ selectedNews, onClose }: Props) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return createPortal(
    <div className="news-detail-container">
      <div className="content-container">
        <div className="news-detail-img-container">
          <button className="close-details-button" onClick={onClose}>
            Close
          </button>
          {selectedNews.imageUrl && (
            <img
              src={selectedNews.imageUrl}
              alt="news image"
              className="news-detail-image"
            />
          )}
        </div>
        <div className="news-detail-text-container">
          <h3>{selectedNews.title}</h3>
          <p className="p-text-container">{selectedNews.content}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default NewsDetailView;
