import "./NewsCard.css";
import type { NewsItem } from "../News/newsTypes";
import { formatDate } from "../../utils/formatDate";

type NewsCardProps = {
  news: NewsItem;
  onToggleRead: (id: string) => void;
  openNewsDetailView: () => void;
};

const NewsCard = ({
  news,
  onToggleRead,
  openNewsDetailView,
}: NewsCardProps) => {
  return (
    <div className="news-card" data-testid="news-card">
      <div className="news-details">
        <div className="news-details-left">
          <p className="news-card-text">
            {formatDate(news.date)} <span className="span-yellow-line">|</span>{" "}
            {news.author}
          </p>
          <p className="news-department">{news.department.toUpperCase()}</p>
        </div>
        <div className="news-status-container">
          {!news.isRead && (
            <p className="status-unread" data-testid="news-card-unread-badge">
              OLÄST
            </p>
          )}
          <input
            type="checkbox"
            checked={news.isRead}
            onChange={() => onToggleRead(news.id)}
            className="news-status-checkbox"
            aria-label="Markera som läst"
          />
        </div>
      </div>

      <div className="news-body">
        <div className="news-text-section">
          <h4 className="news-card-title" data-testid="news-card-title">
            {news.title}
          </h4>

          <div className="news-content-container">
            <p className="news-card-text">{news.content}</p>
            <div className="news-content-fade"></div>
          </div>
        </div>
        {news.imageUrl && (
          <img src={news.imageUrl} alt="news image" className="news-image" />
        )}
        <button className="read-more-button" onClick={openNewsDetailView}>
          Läs mer
        </button>
      </div>
    </div>
  );
};

export default NewsCard;
