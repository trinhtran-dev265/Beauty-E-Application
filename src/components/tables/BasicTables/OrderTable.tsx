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

const orders = [
  {
    id: "ODR-1001",
    customer: "tam@gmail.com",
    total: 700000,
    status: "Pending",
    createdAt: "2026-05-16",
  },

  {
    id: "ODR-1002",
    customer: "john@gmail.com",
    total: 350000,
    status: "Completed",
    createdAt: "2026-05-17",
  },

  {
    id: "ODR-1003",
    customer: "anna@gmail.com",
    total: 500000,
    status: "Shipping",
    createdAt: "2026-05-18",
  },
];

export default function OrderTable() {
  const [isOpen, setIsOpen] = useState(false);

  const [status, setStatus] =
    useState("Pending");

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">

        <Table>

          <TableHeader>

            <TableRow>

              <TableCell
                isHeader
                className="text-center"
              >
                Order ID
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Customer
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Total
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Status
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Date
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Action
              </TableCell>

            </TableRow>

          </TableHeader>

          <TableBody>

            {orders.map((order) => (

              <TableRow
                key={order.id}
              >

                <TableCell className="text-center font-medium">

                  {order.id}

                </TableCell>

                <TableCell className="text-center">

                  {order.customer}

                </TableCell>

                <TableCell className="text-center text-green-600 font-medium">

                  {order.total.toLocaleString()}đ

                </TableCell>

                <TableCell className="text-center">

                  <div className="flex justify-center">

                    <Badge
                      size="sm"
                      color={
                        order.status ===
                        "Completed"
                          ? "success"
                          : order.status ===
                            "Pending"
                          ? "warning"
                          : "info"
                      }
                    >

                      {order.status}

                    </Badge>

                  </div>

                </TableCell>

                <TableCell className="text-center">

                  {order.createdAt}

                </TableCell>

                <TableCell className="text-center">

                  <Button
                    size="sm"
                    onClick={() =>
                      setIsOpen(true)
                    }
                    className="px-3 py-1"
                  >
                    Edit
                  </Button>

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </div>

      <Modal
        isOpen={isOpen}
        onClose={() =>
          setIsOpen(false)
        }
        className="max-w-[400px]"
      >

        <div className="p-6">

          <h4 className="mb-5 text-xl font-semibold">

            Edit Order Status

          </h4>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="w-full rounded-lg border p-3"
          >

            <option>
              Pending
            </option>

            <option>
              Shipping
            </option>

            <option>
              Completed
            </option>

            <option>
              Cancelled
            </option>

          </select>

          <div className="mt-6 flex justify-end gap-3">

            <Button
              variant="outline"
              onClick={() =>
                setIsOpen(false)
              }
            >
              Cancel
            </Button>

            <Button>
              Save
            </Button>

          </div>

        </div>

      </Modal>
    </>
  );
}