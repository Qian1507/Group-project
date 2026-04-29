import { useState, useEffect } from "react";
import "./NewsSlider.css";
import { List } from "react-feather";

type NewsItem = {
	id: string;
	title: string;
	content: string;
	date: string;
	author: string;
	department: string;
	isRead: boolean;
	imageUrl?: string | null;
};

function NewsSlider() {
	const [newsList, setNewsList] = useState<NewsItem[]>([]);
	useEffect(() => {
		fetch("/api/news")
			.then((res) => res.json())
			.then((data: { items: NewsItem[] }) => {
				console.log(data.items);
				setNewsList(data.items);
			});
	}, []);

	return (
		<>
			<ul className="news-render-list">
				{newsList.map((newsObj) => (
					<li key={newsObj.id} className="news-li">
						<img
							className="news-img"
							src={
								newsObj.imageUrl ??
								"https://t4.ftcdn.net/jpg/02/64/15/41/360_F_264154131_XvpBI5fARjB7Qlo4PMrMMTaunXha47NR.jpg"
							}
						/>
						<div className="news-info">
							<span className="news-date">
								{new Date(newsObj.date).toLocaleDateString("sv-SE", {
									day: "numeric",
									month: "long",
									year: "numeric",
								})}
							</span>
							<span className="news-title">{newsObj.title}</span>
							{/* <span>{newsObj.department}</span> */}
						</div>
					</li>
				))}
			</ul>
		</>
	);
}

export default NewsSlider;
