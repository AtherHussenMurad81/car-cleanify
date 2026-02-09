import { reviewData } from "../route";

export async function GET(request, { params }) {
  const { id } = await params;
  console.log(id, "id came successfulkt");

  //   console.log(typeof id);

  const review = reviewData.find(
    (singleData) => singleData.id === parseInt(id),
  );

  return Response.json({ review, message: "data is working" });
}
