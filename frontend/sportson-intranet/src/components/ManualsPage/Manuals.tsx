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

		const contentType = res.headers.get("content-type");

		console.log("Content-Type:", contentType);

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
				<h1>Manuals</h1>
				<ul>
					{manuals.map((manual) => (
						<li key={manual.id} onClick={(e) => getManual(manual)}>
							{manual.brand}
						</li>
					))}
				</ul>
			</div>
		</>
	);
}

export default ManualsPage;
