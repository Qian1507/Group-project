import { useState, useEffect } from "react";
import "./ManualsPage.css";

type Manual = {
  id: string;
  brand: string;
  name: string;
  url: string;
};

function ManualsPage() {
  const [allManuals, setAllManuals] = useState<Manual[]>([]);
  const [manuals, setManuals] = useState<Manual[]>([]);

  useEffect(() => {
    fetch("/api/manuals")
      .then((res) => res.json())
      .then((data: Manual[]) => {
        setAllManuals(data.sort((a, b) => a.brand.localeCompare(b.brand)));
        setManuals(data.sort((a, b) => a.brand.localeCompare(b.brand)));
      });
  }, []);

  const searchHandler = (e: any) => {
    const query = e.target.value.toLowerCase();

    if (!query) {
      setManuals(allManuals);
      return;
    }

    const filtered = allManuals.filter((manual) =>
      manual.brand.toLowerCase().includes(query),
    );

    setManuals(filtered);
  };

  const groupedManuals = manuals.reduce(
    (groups, manual) => {
      const letter = manual.brand.charAt(0).toUpperCase();

      if (!groups[letter]) {
        groups[letter] = [];
      }

      groups[letter].push(manual);
      return groups;
    },
    {} as Record<string, Manual[]>,
  );

  const getManual = async (manual: Manual) => {
    const res = await fetch(`http://localhost:5033/api/manuals/${manual.url}`);

    if (!res.ok) {
      const text = await res.text();
      console.error("Backend error:", text);
      return;
    }

    const blob = await res.blob();

    console.log("Blob size:", blob.size);

    if (blob.size === 0) {
      console.error("Empty PDF received");
      return;
    }

    const url = window.URL.createObjectURL(blob);
    window.open(url);
  };

  return (
    <>
      <div className="manuals-page">
        {" "}
        <h1 className="manuals-title">Handböcker</h1>
        <input
          id="manual-input"
          className="manual-search-input"
          placeholder="search for manuals"
          maxLength={10}
          type="text"
          onChange={searchHandler}
        />
        <ul className="manuals-list">
          {Object.entries(groupedManuals).map(([letter, manuals]) => (
            <li key={letter} className="manual-group">
              <div className="brand-first-letter">{letter}:</div>
              <ul className="manuals-render-list">
                {manuals.map((manual) => (
                  <li
                    key={manual.id}
                    className="manual-li"
                    onClick={() => getManual(manual)}
                  >
                    {manual.brand}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default ManualsPage;
