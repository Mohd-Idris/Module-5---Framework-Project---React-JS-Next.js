import { transactionsData } from "@/app/data/transactionData";
import { titleCase } from "@/app/utils/validate";

// Get all transactions
export async function GET() {
  return Response.json(transactionsData);
}

export async function POST(request) {
  const body = await request.json();
  const formattedDescription = titleCase(body.description);

  const newTransaction = {
    id: Date.now(),
    description: formattedDescription,
    amount: Number(body.amount),
    type: body.type,
    category: body.category,
    date: body.date,
  };
  // Add the transaction at the top of the list
  transactionsData.unshift(newTransaction);

  return (Response.json(newTransaction), { status: 201 });
}
