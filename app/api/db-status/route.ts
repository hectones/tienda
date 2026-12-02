import { connectMongoDB } from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await connectMongoDB();
    await client.db("ryuuenjin").command({ ping: 1 });

    return Response.json({
      connected: true,
      database: "ryuuenjin",
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    return Response.json(
      {
        connected: false,
        error: "No se pudo conectar a MongoDB",
      },
      { status: 503 }
    );
  }
}
