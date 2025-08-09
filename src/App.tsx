import React, { useState } from "react";
import InvestorList from "./components/InvestorList";
import CommitmentBreakdown from "./components/CommitmentBreakdown";

export default function App() {
  const [selectedInvestor, setSelectedInvestor] = useState<number | null>(null);

  return (
    <div>
      {selectedInvestor === null ? (
        <InvestorList onSelect={setSelectedInvestor} />
      ) : (
        <CommitmentBreakdown
          investorId={selectedInvestor}
          onBack={() => setSelectedInvestor(null)}
        />
      )}
    </div>
  );
}
