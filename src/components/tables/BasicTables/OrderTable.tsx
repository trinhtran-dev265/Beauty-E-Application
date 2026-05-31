import { useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";
import Button from "../../ui/button/Button";
import { Modal } from "../../ui/modal";

type Product = {
  name: string;

  quantity: number;

  price: number;
};

type Order = {
  id: string;

  customer: string;

  total: number;

  status: string;

  createdAt: string;

  products: Product[];
};

const orders: Order[] = [
  {
    id: "ODR-1001",

    customer: "tam@gmail.com",

    total: 700000,

    status: "Pending",

    createdAt: "2026-05-16",

    products: [
      {
        name: "Vitamin C Serum",

        quantity: 2,

        price: 350000,
      },
    ],
  },

  {
    id: "ODR-1002",

    customer: "john@gmail.com",

    total: 350000,

    status: "Completed",

    createdAt: "2026-05-17",

    products: [
      {
        name: "Niacinamide Serum",

        quantity: 1,

        price: 350000,
      },
    ],
  },

  {
    id: "ODR-1003",

    customer: "anna@gmail.com",

    total: 500000,

    status: "Shipping",

    createdAt: "2026-05-18",

    products: [
      {
        name: "Kem dưỡng thể Nivea",

        quantity: 2,

        price: 250000,
      },
    ],
  },
];

export default function OrderTable() {
  const [isOpen, setIsOpen] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);

  const [status, setStatus] = useState("Pending");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const openEdit = (order: Order) => {
    setSelectedOrder(order);

    setStatus(order.status);

    setIsOpen(true);
  };

  const openDetail = (order: Order) => {
    setSelectedOrder(order);

    setDetailOpen(true);
  };

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell isHeader className="text-center">
                Order ID
              </TableCell>

              <TableCell isHeader className="text-center">
                Customer
              </TableCell>

              <TableCell isHeader className="text-center">
                Total
              </TableCell>

              <TableCell isHeader className="text-center">
                Status
              </TableCell>

              <TableCell isHeader className="text-center">
                Date
              </TableCell>

              <TableCell isHeader className="text-center">
                Action
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="text-center font-medium">
                  {order.id}
                </TableCell>

                <TableCell className="text-center">{order.customer}</TableCell>

                <TableCell className="text-center font-medium text-green-600">
                  {order.total.toLocaleString()}đ
                </TableCell>

                <TableCell className="text-center">
                  <div className="flex justify-center">
                    <Badge
                      size="sm"
                      color={
                        order.status === "Completed"
                          ? "success"
                          : order.status === "Pending"
                            ? "warning"
                            : order.status === "Shipping"
                              ? "info"
                              : "error"
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </TableCell>

                <TableCell className="text-center">{order.createdAt}</TableCell>

                <TableCell>
                  <div className="flex justify-center gap-2">
                    <Button
                      size="sm"
                      className="px-3 py-1"
                      onClick={() => openEdit(order)}
                    >
                      Edit
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      className="px-3 py-1"
                      onClick={() => openDetail(order)}
                    >
                      View
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Modal */}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="max-w-[400px]"
      >
        <div className="p-6">
          <h4 className="mb-5 text-xl font-semibold">Edit Order Status</h4>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option>Pending</option>

            <option>Shipping</option>

            <option>Completed</option>

            <option>Cancelled</option>
          </select>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>

            <Button>Save</Button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}

      <Modal
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        className="max-w-[600px]"
      >
        {selectedOrder && (
          <div className="p-6">
            <h4 className="mb-6 text-xl font-semibold">Order Detail</h4>

            <div className="space-y-3">
              <div>
                <b>Order ID:</b> {selectedOrder.id}
              </div>

              <div>
                <b>Customer:</b> {selectedOrder.customer}
              </div>

              <div>
                <b>Status:</b> {selectedOrder.status}
              </div>

              <div>
                <b>Products:</b>
              </div>

              <div className="rounded-lg border">
                {selectedOrder.products.map((product, index) => (
                  <div
                    key={index}
                    className="
                    flex
                    justify-between
                    border-b
                    p-3
                    last:border-none
                    "
                  >
                    <div>{product.name}</div>

                    <div>x{product.quantity}</div>

                    <div>{product.price.toLocaleString()}đ</div>
                  </div>
                ))}
              </div>

              <div className="text-right text-lg font-semibold text-green-600">
                Total:
                {selectedOrder.total.toLocaleString()}đ
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
