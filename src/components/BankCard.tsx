import { Building2 } from "lucide-react";
import { Bank } from "@/data/banks";
import { cn } from "@/lib/utils";

interface BankCardProps {
  bank: Bank;
  isActive: boolean;
  isSearching: boolean;
  isSelected: boolean;
  onClick: () => void;
}

const BankCard = ({ bank, isActive, isSearching, isSelected, onClick }: BankCardProps) => {
  // When not searching: all banks are clickable
  // When searching: only matching banks are clickable
  const isClickable = isSearching ? isActive : true;
  
  const handleClick = () => {
    if (!isClickable) return;
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isClickable}
      className={cn(
        "bank-card relative flex flex-col items-center justify-center gap-3 p-6",
        isClickable && "bank-card-active hover:scale-[1.02]",
        !isClickable && "bank-card-inactive",
        isSelected && "ring-2 ring-primary shadow-bank-card-selected"
      )}
      aria-label={`Select ${bank.name}`}
      aria-pressed={isSelected}
    >
      {/* Bank Logo */}
      <div className="relative flex h-16 w-24 items-center justify-center">
        <img
          src={bank.logo}
          alt={`${bank.name} logo`}
          className="h-full w-full object-contain"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.classList.remove("hidden");
          }}
        />
        <Building2 className="hidden h-10 w-10 text-muted-foreground" />
      </div>

      {/* Bank Name */}
      <span className="text-center text-sm font-medium text-foreground">
        {bank.shortName}
      </span>

      {/* Inactive Overlay - only show when searching and not matching */}
      {isSearching && !isActive && (
        <div className="bank-overlay pointer-events-none" aria-hidden="true" />
      )}
    </button>
  );
};

export default BankCard;
