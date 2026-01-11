import './SortSelect.css';

export type SortOption = 'name-asc' | 'name-desc' | 'number-asc' | 'number-desc';

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export const SortSelect = ({ value, onChange }: SortSelectProps) => {
  return (
    <div className="sort-select-container">
      <label htmlFor="sort-select" className="sort-label">Sort by:</label>
      <select
        id="sort-select"
        className="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <option value="name-asc">Name (A-Z)</option>
        <option value="name-desc">Name (Z-A)</option>
        <option value="number-asc">Number (Low-High)</option>
        <option value="number-desc">Number (High-Low)</option>
      </select>
    </div>
  );
};

