import { Bank } from "@/data/banks";
import BankCard from "./BankCard";

interface BankGridProps {
  banks: Bank[];
  searchQuery: string;
  selectedBank: Bank | null;
  onSelectBank: (bank: Bank) => void;
}

const BankGrid = ({ banks, searchQuery, selectedBank, onSelectBank }: BankGridProps) => {
  const normalizedQuery = searchQuery.toLowerCase().trim();
  const isSearching = normalizedQuery.length > 0;
  
  const isBankActive = (bank: Bank) => {
    if (!normalizedQuery) return true; // All banks active when not searching
    return (
      bank.name.toLowerCase().includes(normalizedQuery) ||
      bank.shortName.toLowerCase().includes(normalizedQuery)
    );
  };

  const activeCount = banks.filter(isBankActive).length;

  return (
    <div className="space-y-4">
      {/* Status Message */}
      {isSearching && (
        <p className="text-sm text-muted-foreground">
          {activeCount === 0 ? (
            "No institutions found. Try a different search term."
          ) : (
            <>
              Showing <span className="font-medium text-foreground">{activeCount}</span>{" "}
              {activeCount === 1 ? "institution" : "institutions"}
            </>
          )}
        </p>
      )}

      {!isSearching && (
        <p className="text-sm text-muted-foreground">
          Click any institution to proceed, or search to filter
        </p>
      )}

      {/* Bank Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {banks.map((bank) => (
          <BankCard
            key={bank.id}
            bank={bank}
            isActive={isBankActive(bank)}
            isSearching={isSearching}
            isSelected={selectedBank?.id === bank.id}
            onClick={() => onSelectBank(bank)}
          />
        ))}
      </div>
    </div>
  );
};

export default BankGrid;
