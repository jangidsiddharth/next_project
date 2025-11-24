import BookData from "@/model/book.model";
import { NextResponse } from "next/server";
import ConnectDB from "@/dbConfig/dbConfig";

const POST = async (req: Request) => {
  try {
    await ConnectDB();
    const { title, subHeading, description, noOfPages, price } =
      await req.json();
    const book = new BookData({
      title,
      subHeading,
      description,
      noOfPages,
      price,
    });
    await book.save();
    return NextResponse.json(
      { message: "Book created successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

const GET = async () => {
  try {
    await ConnectDB();
    const books = await BookData.find();
    return NextResponse.json(books, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

export { POST, GET };
