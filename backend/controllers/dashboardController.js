import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import orderModel from "../models/orderModel.js";

const getDashboardData = async (req, res) => {
  try {

    const totalProducts = await productModel.countDocuments();
    const totalUsers = await userModel.countDocuments();
    const totalOrders = await orderModel.countDocuments();

    const orders = await orderModel.find().sort({ date: 1 });

    console.log("Orders:", orders);

    let totalRevenue = 0;

    const monthlySales = [
  { month: "Jan", sales: 0 },
  { month: "Feb", sales: 0 },
  { month: "Mar", sales: 0 },
  { month: "Apr", sales: 0 },
  { month: "May", sales: 0 },
  { month: "Jun", sales: 0 },
  { month: "Jul", sales: 0 },
  { month: "Aug", sales: 0 },
  { month: "Sep", sales: 0 },
  { month: "Oct", sales: 0 },
  { month: "Nov", sales: 0 },
  { month: "Dec", sales: 0 },
];

orders.forEach((order) => {

  console.log("Order:", order);

  const month = new Date(order.date).getMonth();

  console.log("Month:", month);
  console.log("Amount:", order.amount);

  monthlySales[month].sales += Number(order.amount);

});

    orders.forEach((item) => {
      totalRevenue += item.amount;
    });

    res.json({
      success: true,
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue,
      monthlySales,
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export { getDashboardData };