import { dbConnect } from "@/lib/dbConnect";
// import { reviewData } from "../route";
import { ObjectId } from "mongodb";
const reviewRes = await dbConnect("reviews");

export async function GET(request, { params }) {
  const { id } = await params;

  if (id.length != 24) {
    return Response.json(
      {
        message: "Invalid Reviews Id",
      },
      { status: 400 },
    );
  }

  const review = await reviewRes.findOne({ _id: new ObjectId(id) });

  return Response.json({ review, message: "data is working" });
}
export async function PATCH(request, { params }) {
  const { id } = await params;
  const data = await request.json();
  if (id.length != 24) {
    return Response.json(
      {
        message: "Invalid Reviews Id",
      },
      { status: 400 },
    );
  }

  const filter = { _id: new ObjectId(id) };

  const updateDoc = {
    $set: data,
  };

  const review = await reviewRes.updateOne(filter, updateDoc);

  return Response.json({ review, message: "Review Updated Successfully" });
}
export async function DELETE(request, { params }) {
  const { id } = await params;
  const data = await request.json();
  if (id.length != 24) {
    return Response.json(
      {
        message: "Invalid Reviews Id",
      },
      { status: 400 },
    );
  }

  const filter = { _id: new ObjectId(id) };

  const review = await reviewRes.deleteOne(filter);

  return Response.json({ review, message: "Review deleted Successfully" });
}
