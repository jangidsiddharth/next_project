import { NextResponse } from "next/server";
import ConnectDB from "@/dbConfig/dbConfig";
import BookCover from "@/model/cover.model";

// Create Book Cover
const POST = async (req: Request) => {
  try {
    await ConnectDB();
    const {
      coverColor,
      frontTextHeading,
      frontSubHeading,
      spineText,
      textColor,
    } = await req.json();
    const bookCover = new BookCover({
      coverColor,
      frontTextHeading,
      frontSubHeading,
      spineText,
      textColor,
    });
    await bookCover.save();
    return NextResponse.json(
      { message: "Book Cover created successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};
// Read Book Cover
const GET = async () => {
  try {
    await ConnectDB();
    const bookCovers = await BookCover.find();
    return NextResponse.json(bookCovers, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

// Update Book Cover
const PUT = async (req: Request) => {
  try {
    await ConnectDB();
    const { id, coverColor, frontTextHeading, frontSubHeading, spineText } =
      await req.json();
    const bookCover = await BookCover.findByIdAndUpdate(
      id,
      {
        coverColor,
        frontTextHeading,
        frontSubHeading,
        spineText,
      },
      { new: true }
    );
    return NextResponse.json(
      { message: "Book Cover updated successfully", bookCover },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

export { POST, GET, PUT };
