import { useState } from "react";
import "./HeroSlider.css";

interface Slide {
	id: number;
	image: string;
	title: string;
	date: string;
	author: string;
	category: string;
}

const slides: Slide[] = [
	{
		id: 1,
		image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400",
		title: "Stormöte / Fransmöte 26-28 Apr",
		date: "26 Apr 2026",
		author: "Johan Karlsson",
		category: "MARKNAD",
	},
	{
		id: 2,
		image:
			"https://images.unsplash.com/photo-1681295692983-1d32f48472a9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		title: "Nyttig info från Cycleurope",
		date: "30 Apr 2026",
		author: "Johan Karlsson",
		category: "VERKSTAD",
	},
	{
		id: 3,
		image:
			"https://images.unsplash.com/photo-1683199320521-38e3370de70d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		title: "Intern utbildning",
		date: "3 apr 2026",
		author: "Johan Karlsson",
		category: "FÖRSÄLJNING",
	},
];

const HeroSlider = () => {
	const [current, setCurrent] = useState(0);

	const goToPrev = () => {
		setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
	};

	const goToNext = () => {
		setCurrent((prev) => (prev + 1) % slides.length);
	};

	const getVisibleSlides = () => {
		return [
			slides[current % slides.length],
			slides[(current + 1) % slides.length],
			slides[(current + 2) % slides.length],
		];
	};

	return (
		<div className="hero-slider">
			<h2 className="hero-title">Aktuellt på Sportson</h2>
			<div className="hero-wrapper">
				<button className="arrow left" onClick={goToPrev}>
					❮
				</button>
				<div className="slides-container">
					{getVisibleSlides().map((slide) => (
						<div key={slide.id} className="news-card">
							{slide.image && (
								<img
									src={slide.image}
									alt={slide.title}
									className="news-card-image"
								/>
							)}
							<div className="news-card-content">
								<p className="news-card-meta">
									{slide.date} / {slide.author}
								</p>
								<h3>{slide.title}</h3>
								<span className="news-card-category">{slide.category}</span>
							</div>
						</div>
					))}
				</div>
				<button className="arrow right" onClick={goToNext}>
					❯
				</button>
			</div>
			<div className="dots">
				{slides.map((_, index) => (
					<span
						key={index}
						className={`dot ${index === current ? "active" : ""}`}
						onClick={() => setCurrent(index)}
					/>
				))}
			</div>
		</div>
	);
};

export default HeroSlider;
