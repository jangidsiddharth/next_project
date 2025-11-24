import ConnectDB from "@/dbConfig/dbConfig";
import User from "@/model/user.model";
import { NextResponse } from "next/server";

// Create User
const POST = async (req: Request) => {
  try {
    await ConnectDB();
    const { name, email, password } = await req.json();
    const user = new User({ name, email, password });
    await user.save();
    return NextResponse.json(
      { message: "User created successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

//Read User
const GET = async () => {
  try {
    await ConnectDB();
    const users = await User.find();
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};
// UPDATE User
const PUT = async (req: Request) => {
  try {
    await ConnectDB();
    const { id, name, email, password } = await req.json();
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, password },
      { new: true }
    );
    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "User updated", user: updatedUser },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

// DELETE User
const DELETE = async (req: Request) => {
  try {
    await ConnectDB();
    const { id } = await req.json();
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "User deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }
};

export { POST, GET, PUT, DELETE };
