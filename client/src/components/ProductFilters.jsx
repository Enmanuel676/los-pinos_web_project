const filters = [
    ["all", "Todos"],
    ["criolla", "Comida Criolla"],
    ["bebidas", "Bebidas"],
    ["italiana", "Comida Italiana"],
    ["hamburguesas", "Hamburguesas"],
];

export default function ProductFilters({ category, onChange }) {
    return (
        <div className="filter-menu">
            {filters.map(([value, label]) => (
                <button type="button" key={value} className={`filter-btn ${category === value ? "active" : ""}`}
                    aria-pressed={category === value} onClick={() => onChange(value)}>
                    {label}
                </button>
            ))}
        </div>
    );
}
