import { connectToDatabase } from "@/lib/db";
import Todo from "@/models/todo";
import { NextRequest, NextResponse } from "next/server";

// ✅ CREATE TODO
export async function POST(request: NextRequest) {
  try {
    const { title, description } = await request.json();

    // Validate input
    if (!title || !description) {
      return NextResponse.json(
        { message: "Title and Description are required" },
        { status: 400 }
      );
    }
// Connect to mongodb database
    await connectToDatabase();

    // Create new todo document in mongodb
    const data = await Todo.create({ title, description });

    // Return success response with created todo data
    return NextResponse.json(
      { data, message: "Todo created successfully" },
      { status: 201 }
    );
  } 
  // Handle any errors that occur during the process
  catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error },
      { status: 500 }
    );
  }
}

//  GET ALL TODOS
export async function GET() {
  try {
    await connectToDatabase();
//
    const todos = await Todo.find().sort({ createdAt: -1 });
   

    return NextResponse.json({ data: todos,message:"Todos fetched successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching todos", error },
      { status: 500 }
    );
  }
}

// ✅ UPDATE TODO
export async function PATCH(request: NextRequest) {
  try {
    const { id, title, description } = await request.json();

    await connectToDatabase();

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    return NextResponse.json(
      { data: updatedTodo, message: "Todo updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error updating todo", error },
      { status: 500 }
    );
  }
}
// ✅ DELETE TODO (Permanent Delete)
export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json(); // extract id properly

    if (!id) {
      return NextResponse.json(
        { message: "ID is required" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return NextResponse.json(
        { message: "Todo not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Todo deleted permanently" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error deleting todo", error },
      { status: 500 }
    );
  }
}
