export const reviewData = [
  {
    id: 1,
    name: "Murad",
    department: "Accounting",
    email: "murad@company.com",
    salary: 5000,
    active: true,
  },
  {
    id: 2,
    name: "Aisha",
    department: "HR",
    email: "aisha@company.com",
    salary: 4500,
    active: true,
  },
  {
    id: 3,
    name: "John",
    department: "IT",
    email: "john@company.com",
    salary: 6000,
    active: false,
  },
];

export async function POST(request) {
  const newReviewData = await request.json();
  console.log(newReviewData);
  reviewData.push({ ...newReviewData, id: reviewData.length + 1 });
  return Response.json({
    message: "reviewData receive",
    review: newReviewData,
  });
}

export async function GET(request) {
  return Response.json({ reviewData, message: "reviewData is working" });
}
