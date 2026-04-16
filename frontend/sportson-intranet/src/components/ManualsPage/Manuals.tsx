import { useState, useEffect } from "react";
import "./ManualsPage.css";

type Manual = {
	id: string;
	brand: string;
	name: string;
};

function ManualsPage() {
	const [manuals, setManuals] = useState<Manual[]>([]);

	useEffect(() => {
		fetch("/api/manuals")
			.then((res) => res.json())
			.then((data: Manual[]) => setManuals(data));
	}, []);

	const getManual = (e: any) => {};

	return (
		<>
			<div className="manuals-page">
				{" "}
				<h1>Manuals</h1>
				<ul>
					{manuals.map((manual) => (
						<li key={manual.id} onClick={(e) => getManual(e)}>
							{manual.name}
						</li>
					))}
				</ul>
			</div>
		</>
	);
}

export default ManualsPage;
