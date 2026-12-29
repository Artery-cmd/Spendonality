import type { BankConfig } from "./types";

// MONZO
export const monzo: BankConfig = {
    name: "Monzo",
    columns: {
        date: "Date",
        amount: "Amount",
        merchant: "Name",
        category: "Category"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    skipRow: (row) => ["Pot transfer"].includes(row["Type"]),
    hiddenColumns: [
        "Type", "Transaction ID", "Time", "Emoji",
        "Local amount", "Local currency", "Notes and #tags",
        "Address", "Receipt", "Description", "Category split",
        "Money Out", "Money In"
    ],
    detect: {
        requiredHeaders: ["Date", "Amount", "Name"],
        identifyingHeaders: [
            "Transaction ID", "Emoji",
            "Notes and #tags", "Local currency"
        ]
    }
};

// STARLING
export const starling: BankConfig = {
    name: "Starling",
    columns: {
        date: "Date",
        amount: "Amount (GBP)",
        merchant: "Counter Party",
        category: "Spending Category"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: [
        "Reference", "Type", "Balance (GBP)", "Notes"
    ],
    detect: {
        requiredHeaders: ["Date", "Amount (GBP)", "Counter Party"],
        identifyingHeaders: [
            "Spending Category", "Balance (GBP)",
            "Reference", "Type"
        ]
    }
};

// REVOLUT
export const revolut: BankConfig = {
    name: "Revolut",
    columns: {
        date: "Completed Date",
        amount: "Amount",
        merchant: "Description",
        category: "Type"
    },
    dateFormat: "YMD",
    spendingIsNegative: true,
    skipRow: (row) =>
        row["State"] !== "COMPLETED" ||
        row["Currency"] !== "GBP",
    hiddenColumns: [
        "Product", "Started Date", "Currency", "State", "Balance"
    ],
    detect: {
        requiredHeaders: [
            "Completed Date", "Amount", "Description"
        ],
        identifyingHeaders: [
            "Started Date", "Currency", "State", "Product"
        ]
    }
};

// BARCLAYS
export const barclays: BankConfig = {
    name: "Barclays",
    columns: {
        date: "Date",
        amount: "Amount",
        merchant: "Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: ["Balance"],
    detect: {
        requiredHeaders: ["Date", "Amount", "Description"],
        identifyingHeaders: [
            "Balance", "Transaction Type",
            "Category", "Reference"
        ]
    }
};

// LLOYDS / HALIFAX / BANK OF SCOTLAND
export const lloydsGroup: BankConfig = {
    name: "Lloyds / Halifax / Bank of Scotland",
    columns: {
        date: "Date",
        debit: "Money Out (£)",
        credit: "Money In (£)",
        merchant: "Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: ["Type", "Balance (£)"],
    detect: {
        requiredHeaders: [
            "Date", "Description", "Money In (£)", "Money Out (£)"
        ],
        identifyingHeaders: [
            "Date", "Description", "Money In (£)", "Money Out (£)"
        ]
    }
};

// LLOYDS GROUP - ALTERNATE EXPORT FORMAT
export const lloydsAlternate: BankConfig = {
    name: "Lloyds Group (Alternate CSV)",
    columns: {
        date: "Transaction Date",
        debit: "Debit Amount",
        credit: "Credit Amount",
        merchant: "Transaction Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: [
        "Transaction Type", "Sort Code",
        "Account Number", "Balance"
    ],
    detect: {
        requiredHeaders: [
            "Transaction Date",
            "Transaction Description",
            "Debit Amount",
            "Credit Amount"
        ],
        identifyingHeaders: [
            "Transaction Date",
            "Transaction Description",
            "Debit Amount",
            "Credit Amount"
        ]
    }
};

// HSBC / TSB
export const hsbcTsb: BankConfig = {
    name: "HSBC / TSB",
    columns: {
        date: "Transaction date",
        debit: "Debit amount",
        credit: "Credit amount",
        merchant: "Transaction description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: [
        "Transaction Type", "Sort Code",
        "Account Number", "Balance"
    ],
    detect: {
        requiredHeaders: [
            "Transaction date",
            "Transaction description",
            "Debit amount",
            "Credit amount"
        ],
        identifyingHeaders: [
            "Transaction date",
            "Transaction Type",
            "Sort Code",
            "Account Number"
        ]
    }
};

// NATWEST / RBS / ULSTER BANK
export const natwestGroup: BankConfig = {
    name: "NatWest / RBS / Ulster Bank",
    columns: {
        date: "Date",
        amount: "Value",
        merchant: "Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: [
        "Type", "Balance", "Account Name", "Account Number"
    ],
    detect: {
        requiredHeaders: [
            "Date", "Type", "Description", "Value"
        ],
        identifyingHeaders: [
            "Date", "Type", "Description", "Value"
        ]
    }
};

// NATIONWIDE
export const nationwide: BankConfig = {
    name: "Nationwide",
    columns: {
        date: "Date",
        debit: "Paid out",
        credit: "Paid in",
        merchant: "Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    hiddenColumns: [
        "Transaction type", "Balance"
    ],
    detect: {
        requiredHeaders: [
            "Date", "Transaction type",
            "Description", "Paid out", "Paid in"
        ],
        identifyingHeaders: [
            "Date", "Transaction type",
            "Description", "Paid out"
        ]
    }
};

// WISE
export const wise: BankConfig = {
    name: "Wise",
    columns: {
        date: "Date",
        amount: "Amount",
        merchant: "Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    skipRow: (row) => row["Currency"] !== "GBP",
    hiddenColumns: [
        "TransferWise ID", "Currency",
        "Payment Reference", "Running Balance",
        "Exchange From", "Exchange To", "Exchange Rate",
        "Payer Name", "Payee Name", "Payee Account Number",
        "Card Last Four Digits", "Card Holder Full Name",
        "Attachment", "Note", "Total fees"
    ],
    detect: {
        requiredHeaders: [
            "TransferWise ID", "Date", "Amount",
            "Currency", "Description"
        ],
        identifyingHeaders: [
            "TransferWise ID", "Currency",
            "Payment Reference", "Running Balance"
        ]
    }
};

// AMERICAN EXPRESS
export const amex: BankConfig = {
    name: "American Express",
    columns: {
        date: "Date",
        amount: "Amount",
        merchant: "Description",
        category: "Category"
    },
    dateFormat: "DMY",
    spendingIsNegative: false,
    hiddenColumns: [
        "Card Member", "Account #",
        "Extended Details", "Appears On Your Statement As",
        "Address", "Town/City", "Postcode",
        "Country", "Reference", "Note"
    ],
    detect: {
        requiredHeaders: [
            "Date", "Description", "Card Member",
            "Account #", "Amount"
        ],
        identifyingHeaders: [
            "Card Member", "Account #",
            "Date", "Description"
        ]
    }
};

// CHASE UK
export const chase: BankConfig = {
    name: "Chase UK",
    columns: {
        date: "Date",
        amount: "Amount",
        merchant: "Transaction Description"
    },
    dateFormat: "DMY",
    spendingIsNegative: true,
    skipRow: (row) => row["Currency"] !== "GBP",
    hiddenColumns: [
        "Time", "Transaction Type", "Currency", "Balance"
    ],
    detect: {
        requiredHeaders: [
            "Date", "Time", "Transaction Type",
            "Transaction Description", "Amount", "Currency"
        ],
        identifyingHeaders: [
            "Time", "Transaction Type",
            "Transaction Description", "Currency"
        ]
    }
};

export const banks: BankConfig[] = [
    monzo,
    starling,
    revolut,
    barclays,
    lloydsGroup,
    lloydsAlternate,
    hsbcTsb,
    natwestGroup,
    nationwide,
    wise,
    amex,
    chase
];