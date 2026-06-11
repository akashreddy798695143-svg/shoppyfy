import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Users, Package, ShoppingCart } from 'lucide-react';

export const AdminDashboard = () => {
  const stats = [
    { title: 'Total Revenue', value: '$45,231.89', icon: BarChart },
    { title: 'Users', value: '2,350', icon: Users },
    { title: 'Products', value: '1,200', icon: Package },
    { title: 'Orders', value: '345', icon: ShoppingCart },
  ];

  return (
    <div className="p-10 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Placeholder for order list */}
            <p className="text-slate-500">Order list placeholder...</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            {/* Placeholder for quick actions buttons */}
            <p className="text-slate-500">Quick actions buttons...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

