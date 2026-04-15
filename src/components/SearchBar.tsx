interface SearchBarProps {
    textSearch: string;
    onTextSearchChange: (textSearch: string) => void;
    inStockOnly: boolean;
    onInStockOnlyChange: (inStockOnly: boolean) => void;
}

export default function SearchBar({ textSearch, inStockOnly, onTextSearchChange, onInStockOnlyChange }: SearchBarProps) {
    return (
        <form>
            <div>
                <input type="text" placeholder="Search..." value={textSearch} onChange={(e) => onTextSearchChange(e.target.value)} />
            </div>
            <div>
                <label>
                    <input id="in-stock" type="checkbox" checked={inStockOnly} onChange={(e) => onInStockOnlyChange(e.target.checked)} />
                    Only show products in stock
                </label>
            </div>
        </form>
    )
}