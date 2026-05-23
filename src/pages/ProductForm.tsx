import { useState } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

import Label from "../components/form/Label";
import TagManager from "../components/form/TagManager";
import Input from "../components/form/input/InputField";
import Button from "../components/ui/button/Button";

export default function ProductForm() {
    const [categories,setCategories]=
        useState([
        "Skincare",
        "Cleanser",
        "Makeup"
        ]);

        const [skinTypes,setSkinTypes]=
        useState([
        "Da dầu",
        "Da khô",
        "Da hỗn hợp"
        ]);
    
    const [selectedCategory,setSelectedCategory]=
    useState("");
    const [selectedSkinType,setSelectedSkinType]=
    useState("");
    return (
    <>
      <PageMeta
        title="Create Product"
        description="Create Product"
      />

      <PageBreadcrumb
        pageTitle="Create Product"
      />

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">

        <div className="mb-6">

          <h3 className="text-xl font-semibold">
            Product Information
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Create a new product
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div>
            <Label>Product Name</Label>

            <Input
              type="text"
              placeholder="Vitamin C Serum"
            />
          </div>

          <div className="lg:col-span-2">

            <TagManager
                label="Category"
                items={categories}
                selected={selectedCategory}
                setSelected={setSelectedCategory}
                setItems={setCategories}
            />
            </div>

            <div className="lg:col-span-2">

            <TagManager
                label="Skin Type"
                items={skinTypes}
                selected={selectedSkinType}
                setSelected={setSelectedSkinType}
                setItems={setSkinTypes}
                />
            </div>

          <div>
            <Label>Price</Label>

            <Input
              type="number"
              placeholder="350000"
            />
          </div>

          <div>
            <Label>Stock</Label>

            <Input
              type="number"
              placeholder="15"
            />
          </div>

          <div>
            <Label>Image URL</Label>

            <Input
              type="text"
              placeholder="https://..."
            />
          </div>

          <div className="lg:col-span-2">

            <Label>Description</Label>

            <textarea
              rows={5}
              placeholder="Product description..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3 dark:border-gray-700 dark:bg-gray-800"
            />

          </div>

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="outline"
          >
            Cancel
          </Button>

          <Button>
            Create Product
          </Button>

        </div>

      </div>
    </>
  );
}