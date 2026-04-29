import "./NewsFilter.css";

type NewsFilterProps = {
  selectedDepartment: string;
  departments: string[];
  onSelectedDepartment: (department: string) => void;
};

const NewsFilter = ({
  selectedDepartment,
  departments,
  onSelectedDepartment,
}: NewsFilterProps) => {
  return (
    <div className="news-filter-container">
      <select
        name="department filter"
        id="news-department-filter"
        className="news-filter-select"
        data-testid="news-filter-select"
        value={selectedDepartment}
        onChange={(e) => onSelectedDepartment(e.target.value)}
      >
        <option value="">Alla avdelningar</option>
        {departments.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
    </div>
  );
};

export default NewsFilter;
