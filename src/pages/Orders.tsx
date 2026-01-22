import { useState, useEffect } from 'react';
import { Order } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { formatPrice } from '@/data/products';
import { Eye, Edit2, Trash2, Search, LogOut, Lock, Download } from 'lucide-react';
import { toast } from 'sonner';

// Default admin credentials
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'vabelo@2024';

const Orders = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginAttempts, setLoginAttempts] = useState(0);
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Check if user is logged in from session storage
  useEffect(() => {
    const isAuth = sessionStorage.getItem('vabelo_admin_auth') === 'true';
    setIsLoggedIn(isAuth);
  }, []);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('vabelo_orders');
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      setOrders(parsedOrders);
    }
  }, []);

  // Handle login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (loginAttempts >= 3) {
      toast.error('Too many login attempts. Please try again later.');
      return;
    }

    if (loginUsername === ADMIN_USERNAME && loginPassword === ADMIN_PASSWORD) {
      sessionStorage.setItem('vabelo_admin_auth', 'true');
      setIsLoggedIn(true);
      setLoginUsername('');
      setLoginPassword('');
      setLoginAttempts(0);
      toast.success('Logged in successfully');
    } else {
      setLoginAttempts(loginAttempts + 1);
      toast.error(`Invalid credentials. ${3 - loginAttempts} attempts remaining.`);
    }
  };

  // Handle logout
  const handleLogout = () => {
    sessionStorage.removeItem('vabelo_admin_auth');
    setIsLoggedIn(false);
    toast.success('Logged out successfully');
  };

  // Filter orders based on search and filters
  useEffect(() => {
    let filtered = orders;

    // Search by order ID, customer name, or email
    if (searchQuery) {
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    setFilteredOrders(filtered);
  }, [orders, searchQuery, statusFilter]);

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    localStorage.setItem(
      'vabelo_orders',
      JSON.stringify(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      )
    );
    toast.success('Order status updated');
    setIsDialogOpen(false);
  };



  const handleDeleteOrder = (orderId: string) => {
    const updatedOrders = orders.filter((order) => order.id !== orderId);
    setOrders(updatedOrders);
    localStorage.setItem('vabelo_orders', JSON.stringify(updatedOrders));
    toast.success('Order deleted');
  };

  const exportToExcel = () => {
    if (filteredOrders.length === 0) {
      toast.error('No orders to export');
      return;
    }

    // Prepare CSV data
    const headers = ['Order ID', 'Customer Name', 'Email', 'Phone', 'Product', 'Quantity', 'Amount', 'Status', 'Address', 'City', 'Date'];
    // @ts-ignore - order object contains productName and quantity from OrderForm
    const rows = filteredOrders.map((order: any) => [
      order.id,
      order.fullName,
      order.email,
      order.phone,
      order.productName || 'N/A',
      order.quantity || 1,
      order.total,
      order.status.replace('_', ' '),
      order.address,
      order.city,
      new Date(order.createdAt).toLocaleDateString(),
    ]);

    // Create CSV content
    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `orders_export_${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Orders exported to CSV');
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'out_for_delivery':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };



  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Login Screen */}
          {!isLoggedIn ? (
            <div className="max-w-md mx-auto">
              <Card className="border-2 border-accent">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-accent" />
                    Admin Login
                  </CardTitle>
                  <CardDescription>
                    Enter your credentials to access the orders dashboard
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        type="text"
                        placeholder="Enter username"
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                      />
                    </div>
                    {loginAttempts > 0 && (
                      <p className="text-sm text-red-600">
                        {3 - loginAttempts} attempts remaining
                      </p>
                    )}
                    <Button type="submit" variant="accent" className="w-full">
                      Login
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          ) : (
            <>
              {/* Header with Logout */}
              <div className="mb-8 flex justify-between items-start">
                <div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                    Order Management
                  </h1>
                  <p className="text-muted-foreground">
                    View and manage all customer orders
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>

              {/* Stats Cards */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{orders.length}</div>
                    <p className="text-xs text-muted-foreground">All time</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Pending</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {orders.filter((o) => o.status === 'pending').length}
                    </div>
                    <p className="text-xs text-muted-foreground">Awaiting processing</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Out for Delivery</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {orders.filter((o) => o.status === 'out_for_delivery').length}
                    </div>
                    <p className="text-xs text-muted-foreground">In transit</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Delivered</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {orders.filter((o) => o.status === 'delivered').length}
                    </div>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </CardContent>
                </Card>
              </div>

              {/* Filters */}
              <div className="bg-card border rounded-lg p-4 mb-8 space-y-4">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by order ID, customer name, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Order Status</Label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="processing">Processing</SelectItem>
                        <SelectItem value="out_for_delivery">Out for Delivery</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>


                </div>
              </div>

              {/* Export Button */}
              <div className="mb-4 flex justify-end">
                <Button
                  variant="outline"
                  onClick={exportToExcel}
                  className="flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export to CSV
                </Button>
              </div>

              {/* Orders Table */}
              <div className="bg-card border rounded-lg overflow-hidden">
                {filteredOrders.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-muted-foreground">
                      {orders.length === 0
                        ? 'No orders yet'
                        : 'No orders match your filters'}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order ID</TableHead>
                          <TableHead>Customer</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredOrders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium">{order.id}</TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium">{order.fullName}</p>
                                <p className="text-sm text-muted-foreground">{order.email}</p>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{formatPrice(order.total)}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(order.status)}>
                                {order.status.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(order.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Dialog open={isDialogOpen && selectedOrder?.id === order.id}>
                                  <DialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => {
                                        setSelectedOrder(order);
                                        setIsDialogOpen(true);
                                      }}
                                    >
                                      <Eye className="w-4 h-4" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-md">
                                    <DialogHeader>
                                      <DialogTitle>Order Details - {selectedOrder?.id}</DialogTitle>
                                    </DialogHeader>
                                    {selectedOrder && (
                                      <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                          <div>
                                            <p className="text-sm text-muted-foreground">Customer</p>
                                            <p className="font-medium">{selectedOrder.fullName}</p>
                                          </div>
                                          <div>
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="font-medium text-sm">{selectedOrder.email}</p>
                                          </div>
                                          <div>
                                            <p className="text-sm text-muted-foreground">Phone</p>
                                            <p className="font-medium">{selectedOrder.phone}</p>
                                          </div>
                                          <div>
                                            <p className="text-sm text-muted-foreground">City</p>
                                            <p className="font-medium">{selectedOrder.city}</p>
                                          </div>
                                        </div>

                                        <div className="border-t pt-4 space-y-3">
                                          <div>
                                            <Label>Update Status</Label>
                                            <Select
                                              value={selectedOrder.status}
                                              onValueChange={(value) =>
                                                handleUpdateStatus(
                                                  selectedOrder.id,
                                                  value as Order['status']
                                                )
                                              }
                                            >
                                              <SelectTrigger>
                                                <SelectValue />
                                              </SelectTrigger>
                                              <SelectContent>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="processing">
                                                  Processing
                                                </SelectItem>
                                                <SelectItem value="out_for_delivery">
                                                  Out for Delivery
                                                </SelectItem>
                                                <SelectItem value="delivered">Delivered</SelectItem>
                                              </SelectContent>
                                            </Select>
                                          </div>


                                        </div>

                                        <div className="border-t pt-4">
                                          <p className="text-sm text-muted-foreground mb-2">
                                            Order Summary
                                          </p>
                                          <div className="space-y-1 text-sm">
                                            <div className="flex justify-between">
                                              <span>Subtotal:</span>
                                              <span>{formatPrice(selectedOrder.subtotal)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                              <span>Delivery:</span>
                                              <span>{formatPrice(selectedOrder.deliveryCost)}</span>
                                            </div>
                                            <div className="flex justify-between font-bold border-t pt-1">
                                              <span>Total:</span>
                                              <span>{formatPrice(selectedOrder.total)}</span>
                                            </div>
                                            <div className="flex justify-between text-accent">
                                              <span>Amount Paid:</span>
                                              <span>{formatPrice(selectedOrder.amountPaid)}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </DialogContent>
                                </Dialog>

                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteOrder(order.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Orders;