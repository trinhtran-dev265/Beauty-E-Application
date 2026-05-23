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

import Label from "../../form/Label";
import Input from "../../form/input/InputField";

const accounts = [
  {
    id: 1,
    name: "Trần Lê Tú Tâm",
    email: "tam@gmail.com",
    role: "Admin",
    createdAt: "2026-05-16",
  },

  {
    id: 2,
    name: "John Smith",
    email: "john@gmail.com",
    role: "Manager",
    createdAt: "2026-05-17",
  },

  {
    id: 3,
    name: "Anna Lee",
    email: "anna@gmail.com",
    role: "Staff",
    createdAt: "2026-05-18",
  },

  {
    id: 4,
    name: "David",
    email: "david@gmail.com",
    role: "User",
    createdAt: "2026-05-20",
  },
];

export default function BasicTableOne() {
  const [isOpen, setIsOpen] =
    useState(false);

  const [role, setRole] =
    useState("Staff");

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">

        <Table>

          <TableHeader>

            <TableRow>

              <TableCell isHeader>
                Name
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Email
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Role
              </TableCell>

              <TableCell
                isHeader
                className="text-center"
              >
                Created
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

            {accounts.map((user) => (

              <TableRow key={user.id}>

                <TableCell className="font-medium">
                  {user.name}
                </TableCell>

                <TableCell className="text-center">
                  {user.email}
                </TableCell>

                <TableCell className="text-center">

                  <div className="flex justify-center">

                    <Badge
                      size="sm"
                      color={
                        user.role === "Admin"
                          ? "error"
                          : user.role === "Manager"
                          ? "info"
                          : user.role === "Staff"
                          ? "warning"
                          : "light"
                      }
                    >
                      {user.role}
                    </Badge>

                  </div>

                </TableCell>

                <TableCell className="text-center">
                  {user.createdAt}
                </TableCell>

                <TableCell className="text-center">

                  <Button
                    size="sm"
                    className="px-3 py-1"
                    onClick={() =>
                      setIsOpen(true)
                    }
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
        className="max-w-[500px]"
      >

        <div className="p-6">

          <h4 className="mb-5 text-xl font-semibold">
            Edit Account
          </h4>

          <div className="space-y-4">

            <div>

              <Label>Name</Label>

              <Input
                type="text"
                value="Trần Lê Tú Tâm"
              />

            </div>

            <div>

              <Label>Email</Label>

              <Input
                type="text"
                value="tam@gmail.com"
              />

            </div>

            <div>

              <Label>Role</Label>

              <select
                value={role}
                onChange={(e) =>
                  setRole(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border p-3"
              >
                <option>Admin</option>
                <option>Manager</option>
                <option>Staff</option>
                <option>User</option>
              </select>

            </div>

          </div>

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