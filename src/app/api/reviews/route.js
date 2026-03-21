// export const reviewData = [
//   {
//     id: 1,
//     name: "Murad",
//     department: "Accounting",
//     email: "murad@company.com",
//     salary: 5000,
//     active: true,
//   },
//   {
//     id: 2,
//     name: "Aisha",
//     department: "HR",
//     email: "aisha@company.com",
//     salary: 4500,
//     active: true,
//   },
//   {
//     id: 3,
//     name: "John",
//     department: "IT",
//     email: "john@company.com",
//     salary: 6000,
//     active: false,
//   },
// ];

import { dbConnect } from "@/lib/dbConnect";

export async function POST(request) {
  const newReviewData = await request.json();

  const reviewRes = await dbConnect("reviews");
  const res = await reviewRes.insertOne(newReviewData);
  return Response.json({
    message: "reviewData receive",
    review: res,
  });
}

export async function GET(request) {
  const reviewsRes = await dbConnect("reviews");

  const reviews = await reviewsRes.find({}).toArray();

  return Response.json({ reviews, message: "reviewData is working" });
}
