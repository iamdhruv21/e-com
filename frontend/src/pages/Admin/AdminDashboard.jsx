import Chart from "react-apexcharts";
import { useGetUsersQuery } from "@/redux/api/usersApiSlice.js";
import {
  useGetTotalOrdersQuery,
  useGetTotalSalesByDateQuery,
  useGetTotalSalesQuery,
} from "@/redux/api/orderApiSlice.js";

import { useState, useEffect } from "react";
import { DollarSign, Users, ShoppingBag, TrendingUp, Calendar, BarChart3 } from "lucide-react";
import AdminMenu from "./AdminMenu";
import OrderList from "./OrderList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const AdminDashboard = () => {
  const { data: sales, isLoading } = useGetTotalSalesQuery();
  const { data: customers, isLoading: loading } = useGetUsersQuery();
  const { data: orders, isLoading: loadingTwo } = useGetTotalOrdersQuery();
  const { data: salesDetail } = useGetTotalSalesByDateQuery();

  const [state, setState] = useState({
    options: {
      chart: {
        type: "line",
        background: "transparent",
        toolbar: {
          show: false,
        },
      },
      theme: {
        mode: "dark",
      },
      tooltip: {
        theme: "dark",
        style: {
          backgroundColor: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },
      },
      colors: ["hsl(var(--primary))"],
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        width: 3,
      },
      title: {
        text: "Sales Trend",
        align: "left",
        style: {
          fontSize: '18px',
          fontWeight: 600,
          color: "hsl(var(--foreground))",
        },
      },
      grid: {
        borderColor: "hsl(var(--border))",
        strokeDashArray: 3,
      },
      markers: {
        size: 6,
        colors: ["hsl(var(--primary))"],
        strokeColors: "hsl(var(--background))",
        strokeWidth: 2,
        hover: {
          size: 8,
        },
      },
      xaxis: {
        categories: [],
        title: {
          text: "Date",
          style: {
            color: "hsl(var(--muted-foreground))",
          },
        },
        labels: {
          style: {
            colors: "hsl(var(--muted-foreground))",
          },
        },
      },
      yaxis: {
        title: {
          text: "Sales ($)",
          style: {
            color: "hsl(var(--muted-foreground))",
          },
        },
        labels: {
          style: {
            colors: "hsl(var(--muted-foreground))",
          },
          formatter: function (val) {
            return "$" + val.toLocaleString();
          },
        },
        min: 0,
      },
      legend: {
        show: false,
      },
    },
    series: [{ name: "Sales", data: [] }],
  });

  useEffect(() => {
    if (salesDetail) {
      const formattedSalesDate = salesDetail.map((item) => ({
        x: item._id,
        y: item.totalSales,
      }));

      setState((prevState) => ({
        ...prevState,
        options: {
          ...prevState.options,
          xaxis: {
            ...prevState.options.xaxis,
            categories: formattedSalesDate.map((item) => item.x),
          },
        },
        series: [
          { name: "Sales", data: formattedSalesDate.map((item) => item.y) },
        ],
      }));
    }
  }, [salesDetail]);

  const StatCard = ({ title, value, icon: Icon, isLoading, prefix = "", suffix = "" }) => (
      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {isLoading ? (
                <Skeleton className="h-8 w-24" />
            ) : (
                `${prefix}${typeof value === 'number' ? value.toLocaleString() : value}${suffix}`
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </CardContent>
      </Card>
  );

  return (
      <div className="min-h-screen bg-background">
        <AdminMenu />

        <section className="xl:ml-[4rem] md:ml-[0rem] p-6 space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your store&#39;s performance and key metrics
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <StatCard
                title="Total Sales"
                value={sales?.totalSales?.toFixed(2)}
                icon={DollarSign}
                isLoading={isLoading}
                prefix="$"
            />

            <StatCard
                title="Total Customers"
                value={customers?.length}
                icon={Users}
                isLoading={loading}
            />

            <StatCard
                title="Total Orders"
                value={orders?.totalOrders}
                icon={ShoppingBag}
                isLoading={loadingTwo}
            />
          </div>

          {/* Sales Chart */}
          <Card className="col-span-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Sales Analytics
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Track your sales performance over time
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Last 30 days</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                {salesDetail ? (
                    <Chart
                        options={state.options}
                        series={state.series}
                        type="line"
                        height="100%"
                        width="100%"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center space-y-2">
                        <Skeleton className="h-4 w-32 mx-auto" />
                        <Skeleton className="h-4 w-24 mx-auto" />
                      </div>
                    </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recent Orders
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Latest orders from your customers
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <OrderList />
            </CardContent>
          </Card>
        </section>
      </div>
  );
};

export default AdminDashboard;