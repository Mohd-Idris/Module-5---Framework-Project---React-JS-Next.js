import { transactionsData } from "@/app/data/transactionData";
import { titleCase } from "@/app/utils/validate";

// Get a Single transaction
export async function GET(request, { params }) {
  const { id } = await params;
  const transactionID = Number(id);
  const transaction = transactionsData.find((t) => t.id === transactionID);

  if (!transaction) {
    return Response.json({ message: "Transaction Not Found" }, { status: 404 });
  }

  return Response.json(transaction);
}

// UPDATE Transaction
export async function PUT(request, { params }) {
  const { id } = await params;
  const transactionID = Number(id);
  const body = await request.json();
  const index = transactionsData.findIndex((t) => t.id === transactionID);

  if (index === -1) {
    return Response.json({ message: "Transaction Not Found" }, { status: 404 });
  }

  const formattedDescription = titleCase(body.description);

  transactionsData[index] = {
    ...transactionsData[index],
    description: formattedDescription,
    amount: Number(body.amount),
    type: body.type,
    category: body.category,
    date: body.date,
  };

  return Response.json(transactionsData[index]);
}

// DELETE Transaction
export async function DELETE(request, { params }) {
  const { id } = await params;
  const transactionID = Number(id);
  const index = transactionsData.findIndex((t) => t.id === transactionID);

  if (index === -1) {
    return Response.json({ message: "Transaction Not Found" }, { status: 404 });
  }

  transactionsData.splice(index, 1);
  return Response.json({ message: "Deleted successfully!" });
}
