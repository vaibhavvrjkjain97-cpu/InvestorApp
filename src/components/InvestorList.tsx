import { useEffect, useState } from "react";
import axios from "axios";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

interface Investor {
  investorId: number;
  name: string;
  type: string;
  country: string;
  dateAdded: string;
  lastUpdated: string;
  totalCommitment: number; // assuming billions as number
}

interface InvestorListProps {
  onSelect: (investorId: number) => void;
}

export default function InvestorList({ onSelect }: InvestorListProps) {
  const [investors, setInvestors] = useState<Investor[]>([]);

  useEffect(() => {
    axios
      .get<Investor[]>("http://localhost:5107/api/Investors")
      .then((res) => {
        console.log(res.data);
        setInvestors(res.data);
      })
      .catch((err) => console.error("Error fetching investors:", err));
  }, []);

return (
    <div>
        <h1 style={{ textAlign: "center", margin: "20px 0", fontSize: "2rem" }}>
        Investors
        </h1>
        <TableContainer component={Paper} style={{ marginTop: "20px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center"><strong>Id</strong></TableCell>
              <TableCell align="center"><strong>Name</strong></TableCell>
              <TableCell align="center"><strong>Type</strong></TableCell>
              <TableCell align="center"><strong>Date Added</strong></TableCell>
              <TableCell align="center"><strong>Total Commitment</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {investors.map((inv) => (
              <TableRow
                key={inv.investorId}
                hover
                style={{ cursor: "pointer" }}
                onClick={() => onSelect(inv.investorId)}
              >
                <TableCell align="center">{inv.investorId}</TableCell>
                <TableCell align="center">{inv.name}</TableCell>
                <TableCell align="center">{inv.type}</TableCell>
                <TableCell align="center">
                  {new Date(inv.dateAdded).toDateString()}
                </TableCell>
                <TableCell align="center">{inv.totalCommitment || "N/A"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
);
}
