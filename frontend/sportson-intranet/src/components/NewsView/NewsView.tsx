import { mockNews } from "../NewsCard/mockNews";
import NewsCard from "../NewsCard/NewsCard";
import "./NewsView.css";

const NewsView = () => {
  return (
    <>
      <div>
        <h3>Nyhetsflöde</h3>

        <ul className="news-list">
          {mockNews.map((newsItem) => (
            <li key={newsItem.id}>
              <NewsCard news={newsItem} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default NewsView;
