import { useState } from "react";
import InteracBrandLogo from "../assets/Interac_Brand_2021.png";
import SearchBar from "@/components/SearchBar";
import SelectedBank from "@/components/SelectedBank";
import BankGrid from "@/components/BankGrid";
import DepositSection from "@/components/DepositSection";
import DepositModal from "@/components/DepositModal";
import { banks, visibleBanks, Bank } from "@/data/banks";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

import { depositConfig } from "@/config/depositConfig";



const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectBank = (bank: Bank) => {
    setSelectedBank(bank);
    setSearchQuery("");
    setIsModalOpen(true);
  };

  const handleClearSelection = () => {
    setSelectedBank(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ================= HEADER ================= */}
      {/* Header */}
      <header className="border-b border-border bg-[#1c1601]">
        
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-4 sm:px-6 lg:px-16">
          
          {/* LOGO - LEFT SIDE */}
          <div className="flex items-center">
            
            <div className="flex h-12 w-12 items-center justify-center rounded-lg">
              
              <img
                src={InteracBrandLogo}
                alt="Interac"
                className="h-24 w-24 object-contain"
              />
            </div>
          </div>
          {/* TEXT - RIGHT SIDE */}
<div className="flex flex-row items-center min-w-0 text-xs lg:text-sm gap-3 lg:gap-8">
            
            <Link
              to=""
              className="truncate font-normal text-white hover:text-[#ffb829] transition-colors duration-200"
            >
              
              Contact Us
            </Link>
            <Link
              to=""
              className="truncate font-normal text-white hover:text-[#ffb829] transition-colors duration-200"
            >
              
              About
            </Link>
            <Link
              to=""
              className="truncate font-normal text-white hover:text-[#ffb829] transition-colors duration-200"
            >
              
              Français
            </Link>
            <Link to="" className="truncate font-normal text-white">
              
              <Icon icon="ph:question-thin" width="38" height="38" />
            </Link>
          </div>
        </div>
      </header>
      {/* ================= MAIN ================= */}
      <main className="mx-auto max-w-6xl px-3 py-6 sm:px-6 lg:px-16">
        {/* -------- Deposit Summary -------- */}
<div className="flex flex-col gap-3 pb-[40px] lg:pb-0 lg:flex-row lg:justify-center lg:items-center w-full">
          <div className="flex w-full border-r border-neutral-300 pr-[20%] gap-4 pb-3">
            <Icon
              icon="system-uicons:download"
              width="40"
              height="40"
              className="text-neutral-500"
            />

            <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-black">Deposit Your Money</h1>
              <h2 className="text-4xl font-medium">
               {depositConfig.amount} <span className="text-3xl font-normal">CAD</span>
              </h2>
              <h3 className="flex gap-2 text-2xl font-semibold">
                From :
                <span className="font-normal uppercase">{depositConfig.fromName}</span>
              </h3>
            </div>
          </div>

          <div className="flex w-full flex-col pl-4 text-sm">
            <div className="flex gap-[20%]">
              <p className="font-semibold">Expires:</p>
              <p>{depositConfig.expiryDate}</p>
            </div>
            <div className="flex gap-[15%]">
              <p className="font-semibold">Reference#:</p>
              <p>{depositConfig.referenceNumber}</p>
            </div>
          </div>
        </div>

        <div className="h-[2px] w-full bg-neutral-300" />

        {/* -------- Bank Selection -------- */}
        <div className=" space-y-6 mt-4">
<div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-6 w-full">
            <h3 className="flex text-xl font-semibold w-full pl-8">
              Select Your Financial Institution
            </h3>

            <div className="w-full">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                banks={banks}
                onBankSelect={handleSelectBank}
              />

              {selectedBank && (
                <SelectedBank 
                  bank={selectedBank} 
                  onClear={handleClearSelection}
                />
            )}
            </div>
          </div>

          <BankGrid
            banks={searchQuery ? banks : visibleBanks}
            searchQuery={searchQuery}
            selectedBank={selectedBank}
            onSelectBank={handleSelectBank}
          />

          {/* -------- OR / Manual Deposit -------- */}
          <div className="flex flex-col items-center pt-8">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-500 text-white">
              OR
            </div>

            <DepositSection
              selectedBankFromGrid={selectedBank?.id || null}
              onDeposit={(bank) => {
                if (bank) setSelectedBank(bank);
                setIsModalOpen(true);
              }}
            />
          </div>
        </div>

        {/* -------- Footer -------- */}
        <div className="my-6 h-[2px] w-full bg-neutral-300" />

<div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-16 text-[14px]">
          <Link to="">Interac e-Transfer</Link>
          <Link to="">Privacy Policy</Link>
          <Link to="">Security</Link>
          <span className="flex items-center gap-2 text-neutral-500">
               This is a secure Transaction            
        <Icon icon="nimbus:lock" width="16" height="16" />
          </span>
        </div>

        <div className="my-4 h-[1px] w-full bg-neutral-300" />

<footer className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-0 py-3 text-xs">
          <img src={InteracBrandLogo} alt="Interac" width={50} />

          <div className="flex flex-col">
            <p>
              © 2000 — 2025 Interac Corp. All rights reserved.
              <span className="ml-2">Terms of Use</span>
            </p>
            <p className="self-end">® Trade-marks of Interac Corp.</p>
          </div>
        </footer>
      </main>
      {/* ================= MODAL ================= */}
      <DepositModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        bank={selectedBank}
      />
    </div>
  );
};

export default Index;
