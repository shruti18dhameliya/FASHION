import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import {
ResponsiveContainer,
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
CartesianGrid
} from "recharts";

const Dashboard = ({ token }) => {

  const [dashboard, setDashboard] = useState({});

  const fetchDashboard = async () => {

    const response = await axios.get(
      backendUrl + "/api/dashboard",
      {
        headers: { token },
      }
    );

    if (response.data.success) {
      setDashboard(response.data);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div>

      <h2 className="text-2xl font-bold mb-8">
        Dashboard
      </h2>

      <div className="grid grid-cols-4 gap-5">

        <div className="border rounded-lg p-6 shadow">
          <p>Total Products</p>
          <h1 className="text-3xl font-bold">
            {dashboard.totalProducts}
          </h1>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <p>Total Users</p>
          <h1 className="text-3xl font-bold">
            {dashboard.totalUsers}
          </h1>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <p>Total Orders</p>
          <h1 className="text-3xl font-bold">
            {dashboard.totalOrders}
          </h1>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <p>Total Revenue</p>
          <h1 className="text-3xl font-bold">
            ${dashboard.totalRevenue}
          </h1>
        </div>

      </div>

{/* Monthly Sales Graph */}

<div className="mt-10 bg-white p-6 rounded-xl shadow">

  <h2 className="text-xl font-semibold mb-5">
    Monthly Sales
  </h2>

  <ResponsiveContainer width="100%" height={350}>
    <BarChart data={dashboard.monthlySales}>

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Bar
        dataKey="sales"
        fill="#ec4899"
        radius={[8, 8, 0, 0]}
      />

    </BarChart>
  </ResponsiveContainer>

</div>

    </div>
  );
};

export default Dashboard;