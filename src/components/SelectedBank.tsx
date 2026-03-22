import { Building2, X } from "lucide-react";
import { Bank } from "@/data/banks";

interface SelectedBankProps {
  bank: Bank;
  onClear: () => void;
}

const SelectedBank = ({ bank, onClear }: SelectedBankProps) => {
  return (
    <div className="selected-container animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-border bg-card">
            <img
              src={bank.logo}
              alt={`${bank.name} logo`}
              className="h-8 w-8 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <Building2 className="hidden h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Selected Financial Institution</p>
            <p className="text-lg font-semibold text-foreground">{bank.name}</p>
          </div>
        </div>
        <button
          onClick={onClear}
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Clear selection"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default SelectedBank;
