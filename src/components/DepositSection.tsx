import { useState } from "react";
import { Check } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { banks } from "@/data/banks";

import { Icon } from "@iconify/react";


const provinces = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
];

const creditUnions = [
  "Meridian Credit Union",
  "Vancity",
  "Coast Capital Savings",
  "FirstOntario Credit Union",
  "Servus Credit Union",
  "Conexus Credit Union",
  "Affinity Credit Union",
  "Steinbach Credit Union",
];

interface DepositSectionProps {
  selectedBankFromGrid: string | null;
  onDeposit?: (bank: typeof banks[0] | null) => void;
}

const DepositSection = ({ selectedBankFromGrid, onDeposit }: DepositSectionProps) => {
  const [financialInstitution, setFinancialInstitution] = useState<string>("");
  const [province, setProvince] = useState<string>("");
  const [creditUnion, setCreditUnion] = useState<string>("");

  const isDepositEnabled = 
    (financialInstitution && province) || (creditUnion && province);

  const handleDeposit = () => {
    if (isDepositEnabled && onDeposit) {
      // Find the selected bank from the banks array
      const selectedBank = banks.find(b => b.id === financialInstitution) || null;
      onDeposit(selectedBank);
    }
  };

  return (
    <div className="w-full space-y-6">
        
        <p className="text-md font-semibold text-center text-black py-2">
Select Financial Institution or Province/Territory and Credit Union 
        </p>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        {/* Item 1: Financial Institution Select */}
        <div className="flex-1">
          <label className="mb-2 block text-sm font-medium text-foreground">
            Financial Institution
          </label>
          <div className="flex items-center gap-2">
            <Select value={financialInstitution} onValueChange={setFinancialInstitution}>
              <SelectTrigger className="w-full bg-card">
                <SelectValue placeholder="Select financial institution" />
              </SelectTrigger>
              <SelectContent className="bg-card">
                {banks.map((bank) => (
                  <SelectItem key={bank.id} value={bank.id}>
                    {bank.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {financialInstitution && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary">
                <Check className="h-5 w-5 text-white" />
              </div>
            )}
          </div>
          <span className="flex pl-1 text-xs text-neutral-500 pt-1">Select a Financial Institution from the list above</span>
        </div>

        {/* Item 2: Container with Province and Credit Union */}
        <div className="flex flex-1 flex-col gap-4 border-l border-neutral-300 pl-[2%]">
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Province or Territory
            </label>
            <div className="flex items-center gap-2">
              <Select value={province} onValueChange={setProvince}>
                <SelectTrigger className="w-full bg-card">
                  <SelectValue placeholder="Select province or territory" />
                </SelectTrigger>
                <SelectContent className="bg-card">
                  {provinces.map((prov) => (
                    <SelectItem key={prov} value={prov}>
                      {prov}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {province && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary">
                  <Check className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
          <span className="flex pl-1 text-xs text-neutral-500 pt-1">Select a Province from the list above
</span>          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">
              Credit Union
            </label>
            <div className="flex items-center gap-2">
              <Select value={creditUnion} onValueChange={setCreditUnion}>
                <SelectTrigger className="w-full bg-card">
                  <SelectValue placeholder="Select credit union" />
                </SelectTrigger>
                <SelectContent className="bg-card">
                  {creditUnions.map((cu) => (
                    <SelectItem key={cu} value={cu}>
                      {cu}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {creditUnion && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary">
                  <Check className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
          <span className="flex pl-1 text-xs text-neutral-500 pt-1">Select a Credit Union from the list above

</span>
          </div>
        </div>
      </div>

      {/* Deposit Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleDeposit}
          disabled={!isDepositEnabled}
          className="w-full sm:w-auto text-black rounded-sm py-6 px-8 font-semibold text-md"
          size="lg"
        >
          Deposit {">"}        </Button>
      </div>


    </div>
  );
};

export default DepositSection;
