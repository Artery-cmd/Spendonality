import './BankDropdown.css';
import type { BankConfig } from "../types";
import { useState } from "react";

import { ChevronDown } from 'lucide-react';

interface BankDropdownProps {
    banks: BankConfig[];
    value: BankConfig | null;
    onSelect: (bank: BankConfig) => void;
}

export default function BankDropdown({ banks, value, onSelect, }: BankDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    const filteredBanks = banks.filter((bank) => bank.name.toLowerCase().includes(search.toLowerCase()));

    const handleSelect = (bank: BankConfig) => {
        onSelect(bank);
        setIsOpen(false);
        setSearch("");
    };

    return (
        <div className="bank-dropdown">
            <button
                type="button"
                className="dropdown-trigger"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                {value?.name ?? "Select a bank"}
                <ChevronDown size={18} className={isOpen ? "rotated" : ""} />
            </button>

            {isOpen && (
                <div className="dropdown-menu">
                    <input
                        type="text"
                        placeholder="Search banks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        autoFocus
                    />

                    <div className="bank-list">
                        {filteredBanks.map((bank) => (
                            <button
                                type="button"
                                key={bank.name}
                                className="bank-option"
                                onClick={() => handleSelect(bank)}
                            >
                                {bank.name}
                            </button>
                        ))}

                        {filteredBanks.length === 0 && (
                            <p>No Banks Found.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}


