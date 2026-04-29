import { useState } from "react";
import "./Campaigns.css";

function Campaigns() {
	const [activeIndex, setActiveIndex] = useState<number | null>(null);
	const [selectedMonth, setSelectedMonth] = useState(String);
	const [openSelectedMonth, setOpenSelectedMonth] = useState(false);
	const months: string[] = [
		"Januari",
		"Februari",
		"Mars",
		"April",
		"Maj",
		"Juni",
		"Juli",
		"Augusti",
		"September",
		"Oktober",
		"November",
		"December",
	];

	const selectMonth = (month: any, index: any) => {
		setSelectedMonth(month);
		setActiveIndex(index);
		setOpenSelectedMonth(!openSelectedMonth);

		if (openSelectedMonth == true) {
			setOpenSelectedMonth(true);
		}
	};

	const monthList = months.map((month, index) => (
		<li
			key={month}
			className={activeIndex === index ? "month-li-clicked" : "month-li"}
			onClick={() => selectMonth(month, index)}
		>
			{month}
		</li>
	));

	return (
		<>
			<div className="campaign-calendar-container">
				<h3 className="h3-campaign-calendar">Kampanjkalender</h3>
				<div className="campaign-calendar">
					<ul className="months-ul">{monthList}</ul>
				</div>

				{openSelectedMonth && (
					<div className="selected-campaign-info">
						<h3 className="h3-campaign-calendar">
							{selectedMonth}
							<div className="event-wrapper-campaign">
								<img
									className="campaign-info-img"
									src="https://images.unsplash.com/photo-1506316940527-4d1c138978a0?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
								/>
								<div className="info-month-wrapper">
									<span className="event-info-title">
										Mountain Bike säsongen är här!
									</span>
									<div className="event-date">
										<span className="event-info-date">1-3 {selectedMonth}</span>
									</div>
								</div>
								<div className="info-type-wrapper">
									<div className="info-type">
										<span className="info-type focus">Focus</span>
									</div>
								</div>
							</div>

							<div className="event-wrapper-campaign">
								<img
									className="campaign-info-img"
									src="https://images.unsplash.com/photo-1758520144658-c87be518b87e?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
								/>
								<div className="info-month-wrapper">
									<span className="event-info-title">Party hos Bengt!</span>
									<div className="event-date">
										<span className="event-info-date">29 {selectedMonth}</span>
									</div>
								</div>
								<div className="info-type-wrapper">
									<div className="info-type">
										<span className="info-type fritid">Fritid</span>
									</div>
								</div>
							</div>
						</h3>
					</div>
				)}
			</div>
		</>
	);
}

export default Campaigns;
