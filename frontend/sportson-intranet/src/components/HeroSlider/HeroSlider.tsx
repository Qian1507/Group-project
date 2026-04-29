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
    image: "",
    title: "Nyttig info från Cycleurope",
    date: "30 Apr 2026",
    author: "Johan Karlsson",
    category: "VERKSTAD",
  },
  {
    id: 3,
    image: "",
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
        <button className="arrow left" onClick={goToPrev}>❮</button>
        <div className="slides-container">
          {getVisibleSlides().map((slide) => (
            <div key={slide.id} className="news-card">
              {slide.image && (
                <img src={slide.image} alt={slide.title} className="news-card-image" />
              )}
              <div className="news-card-content">
                <p className="news-card-meta">{slide.date} / {slide.author}</p>
                <h3>{slide.title}</h3>
                <span className="news-card-category">{slide.category}</span>
              </div>
            </div>
          ))}
        </div>
        <button className="arrow right" onClick={goToNext}>❯</button>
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