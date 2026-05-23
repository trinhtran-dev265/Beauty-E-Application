import { useState } from "react";

import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

import Label from "../components/form/Label";
import Input from "../components/form/input/InputField";
import Button from "../components/ui/button/Button";

export default function AccountForm() {

const [role,setRole]=
useState("Staff");

return(
<>

<PageMeta
title="Create Account"
description="Create Account"
/>

<PageBreadcrumb
pageTitle="Create Account"
/>

<div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">

<div className="mb-6">

<h3 className="text-xl font-semibold">
Account Information
</h3>

<p className="mt-1 text-sm text-gray-500">
Create new account
</p>

</div>

<div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

<div>

<Label>
Full Name
</Label>

<Input
type="text"
placeholder="Trần Lê Tú Tâm"
/>

</div>

<div>

<Label>
Email
</Label>

<Input
type="email"
placeholder="tam@gmail.com"
/>

</div>

<div>

<Label>
Password
</Label>

<Input
type="password"
placeholder="********"
/>

</div>

<div>

<Label>
Role
</Label>

<select
value={role}
onChange={(e)=>
setRole(
e.target.value
)
}
className="w-full rounded-lg border border-gray-300 p-3 dark:border-gray-700 dark:bg-gray-800"
>

<option>
Admin
</option>

<option>
Manager
</option>

<option>
Staff
</option>

<option>
User
</option>

</select>

</div>

</div>

<div className="mt-8 flex justify-end gap-3">

<Button
variant="outline"
>
Cancel
</Button>

<Button>
Create Account
</Button>

</div>

</div>

</>
)

}