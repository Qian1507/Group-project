import { mockNews } from "../NewsCard/mockNews";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";

const NewsView = () => {
  return (
    <>
      <div>
        <h3 className="news-title">Nyhetsflöde</h3>

        <ul className="news-list">
          {mockNews.map((newsItem) => (
            <li key={newsItem.id} className="news-list-item">
              <NewsCard news={newsItem} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default NewsView;
