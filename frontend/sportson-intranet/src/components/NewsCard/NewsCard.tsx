import { useState } from "react";
import "./NewsCard.css";

type NewsMockItem = {
  id: number;
  title: string;
  content: string;
  date: string;
  author: string;
  department: string;
  isRead: boolean;
};

type Props = {
  news: NewsMockItem;
};

const NewsCard = ({ news }: Props) => {
  const [isChecked, setIsChecked] = useState(news.isRead);
  return (
    <div className="news-card">
      <div className="news-details">
        <p>
          {news.date} <span className="span-yellow-line">|</span> {news.author}
        </p>
        <p className="news-department">{news.department.toUpperCase()}</p>
        <div className="news-status-container">
          {!isChecked && <p className="status-unread">OLÄST</p>}
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />
        </div>
      </div>

      <h4>{news.title}</h4>
      <div className="news-content-container">
        <p>{news.content}</p>
        <div className="news-content-fade"></div>
      </div>
    </div>
  );
};

export default NewsCard;
