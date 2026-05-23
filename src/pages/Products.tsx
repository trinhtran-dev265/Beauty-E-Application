import { useState } from "react";

import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

import Label from "../components/form/Label";
import Button from "../components/ui/button/Button";
import { Modal } from "../components/ui/modal";
import Input from "../components/form/input/InputField";

const products = [
  {
    id: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
    name: "Vitamin C Serum",
    category: "Skincare",
    skinType: "Da dầu",
    price: 350000,
    stock: 15,
  },

  {
    id: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1617897903246-719242758050",
    name: "Niacinamide Serum",
    category: "Skincare",
    skinType: "Da hỗn hợp",
    price: 280000,
    stock: 8,
  },
];

export default function Products() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <PageMeta
        title="Products"
        description="Products Management"
      />

      <PageBreadcrumb pageTitle="All Products" />

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">

        <table className="w-full table-fixed">

          <thead className="border-b bg-gray-50 dark:bg-gray-800">

            <tr>

              <th className="w-[35%] p-5 text-left font-semibold">
                Product
              </th>

              <th className="p-5 text-center font-semibold">
                Category
              </th>

              <th className="p-5 text-center font-semibold">
                Skin Type
              </th>

              <th className="p-5 text-center font-semibold">
                Price
              </th>

              <th className="p-5 text-center font-semibold">
                Stock
              </th>

              <th className="p-5 text-center font-semibold">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product.id}
                className="border-b transition hover:bg-gray-50 dark:hover:bg-gray-800"
              >

                <td className="p-5">

                  <div className="flex items-center gap-4">

                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-14 w-14 rounded-lg object-cover"
                    />

                    <span className="font-medium text-gray-800 dark:text-white">
                      {product.name}
                    </span>

                  </div>

                </td>

                <td className="p-5 text-center">
                  {product.category}
                </td>

                <td className="p-5 text-center">
                  {product.skinType}
                </td>

                <td className="p-5 text-center font-medium text-green-600">
                  {product.price.toLocaleString()}đ
                </td>

                <td className="p-5 text-center">
                  {product.stock}
                </td>

                <td className="p-5">

                  <div className="flex justify-center gap-2">

                    <button
                      onClick={openModal}
                      className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[700px] m-4"
      >

        <div className="p-6">

          <h4 className="mb-2 text-2xl font-semibold">
            Edit Product
          </h4>

          <p className="mb-6 text-gray-500">
            Update product information
          </p>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            <div>

              <Label>
                Product Name
              </Label>

              <Input
                type="text"
                value="Vitamin C Serum"
              />

            </div>

            <div>

              <Label>
                Category
              </Label>

              <Input
                type="text"
                value="Skincare"
              />

            </div>

            <div>

              <Label>
                Skin Type
              </Label>

              <Input
                type="text"
                value="Da dầu"
              />

            </div>

            <div>

              <Label>
                Price
              </Label>

              <Input
                type="text"
                value="350000"
              />

            </div>

            <div>

              <Label>
                Stock
              </Label>

              <Input
                type="text"
                value="15"
              />

            </div>

            <div>

              <Label>
                Image URL
              </Label>

              <Input
                type="text"
                value="https://..."
              />

            </div>

          </div>

          <div className="mt-6 flex justify-end gap-3">

            <Button
              variant="outline"
              onClick={closeModal}
            >
              Cancel
            </Button>

            <Button>
              Save Changes
            </Button>

          </div>

        </div>

      </Modal>

    </>
  );
}