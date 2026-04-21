import { useState, useEffect } from "react";
import "./ManualsPage.css";

type Manual = {
	id: string;
	brand: string;
	name: string;
	url: string;
};

function ManualsPage() {
	const [manuals, setManuals] = useState<Manual[]>([]);

	useEffect(() => {
		fetch("/api/manuals")
			.then((res) => res.json())
			.then((data: Manual[]) => setManuals(data));
	}, []);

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
				<h1 className="manuals-title">Manuals</h1>
				<div className="search-input-wrapper">
					<input
						id="manual-input"
						className="manual-search-input"
						placeholder="search for manuals"
						type="text"
					/>
				</div>
				<ol className="manuals-list" type="A">
					{manuals.map((manual) => (
						<li
							className="manual-li"
							key={manual.id}
							onClick={() => getManual(manual)}
						>
							{manual.brand}
						</li>
					))}
				</ol>
			</div>
		</>
	);
}

export default ManualsPage;
