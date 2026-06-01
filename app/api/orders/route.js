import connectDB from "@/lib/db";
import Order from "@/models/Order";

export async function POST(request) {
  await connectDB();

  try {
    const body = await request.json();
    const { customerName, apartment, phone, email, items, total } = body;

    if (!customerName || !apartment || !phone || !email || !Array.isArray(items) || items.length === 0) {
      return Response.json({ error: "Missing required order details." }, { status: 400 });
    }

    const order = await Order.create({
      customerName,
      apartment,
      phone,
      email,
      items: items.map((item) => ({
        productId: item._id,
        title: item.title,
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
        image: item.image,
        category: item.category,
      })),
      total: Number(total) || 0,
    });

    return Response.json({ success: true, orderId: order._id });
  } catch (error) {
    console.error("Order creation failed", error);
    return Response.json({ error: "Failed to save the order. Please try again." }, { status: 500 });
  }
}
