import { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  ButtonGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

interface Commitment {
  commitmentId: number;
  assetClass: string;
  currency: string;
  amount: number; 
}

interface CommitmentBreakdownProps {
  investorId: number;
  onBack: () => void;
}

export default function CommitmentBreakdown({
  investorId,
  onBack,
}: CommitmentBreakdownProps) {
  const [commitments, setCommitments] = useState<Commitment[]>([]);
  const [filter, setFilter] = useState<string>("All");
  const [totals, setTotals] = useState<Record<string, number>>({});

  useEffect(() => {
    const url = filter !== "All"
  ? `http://localhost:5107/api/commitments/GetByInvestorId/${investorId}?assetClass=${filter}`
  : `http://localhost:5107/api/commitments/GetByInvestorId/${investorId}`;
    axios
      .get<Commitment[]>(
        url
      )
      .then((res) => {
        setCommitments(res.data);

        const grouped = res.data.reduce((acc, curr) => {
          acc[curr.assetClass] = (acc[curr.assetClass] || 0) + curr.amount;
          return acc;
        }, {} as Record<string, number>);

        const allTotal = res.data.reduce(
          (sum, item) => sum + item.amount,
          0
        );
        setTotals({ ...grouped, All: allTotal });
      })
      .catch((err) =>
        console.error("Error fetching commitments:", err)
      );
  }, [investorId, filter]);

  const displayed =
    filter === "All"
      ? commitments
      : commitments.filter((c) => c.assetClass === filter);

      return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" align="center" gutterBottom>
        Commitments
      </Typography>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <ButtonGroup variant="contained" color="primary">
          {Object.entries(totals).map(([key, value]) => (
            <Button key={key} onClick={() => setFilter(key)}>
              {key} £{(value / 1_000_000).toFixed(1)}
              {value > 1_000_000_000 ? "B" : "M"}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <TableContainer component={Paper} style={{ marginBottom: "20px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center"><strong>Commitment ID</strong></TableCell>
              <TableCell align="center"><strong>Asset Class</strong></TableCell>
              <TableCell align="center"><strong>Currency</strong></TableCell>
              <TableCell align="center"><strong>Amount</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayed.map((c) => (
              <TableRow key={c.commitmentId} hover>
                <TableCell align="center">{c.commitmentId}</TableCell>
                <TableCell align="center">{c.assetClass}</TableCell>
                <TableCell align="center">{c.currency}</TableCell>
                <TableCell align="center">{(c.amount / 1_000_000).toFixed(1)}M</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button variant="outlined" color="secondary" onClick={onBack}>
          Back to Investors
        </Button>
      </div>
    </div>
  );
}
