import { useState } from "react";
import { z } from "zod";

// restriction rules
const itemSchema = z.object({
  itemName: z.string().min(3, "Item name must be at least 3 alphabets"),
  quantity: z.number({ invalid_type_error: "Quantity must be a number" })
             .int("Quantity must be an integer")
             .nonnegative("Quantity must be more than or equal to zero")
});

export function AddItem({ onAddItem }) {
  const [itemName, setItemname] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [errors, setErrors] = useState({}); 

  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToValidate = {
      itemName: itemName,
      quantity: Number(quantity)
    };

    const result = itemSchema.safeParse(dataToValidate);
    console.log("Zod result:", result);

    if (!result.success) {
      const formattedErrors = {};
      
      result.error.issues.forEach((issue) => {
        formattedErrors[issue.path[0]] = issue.message;
      });
      
      setErrors(formattedErrors);
      return; 
    } 
    

    setErrors({});

    const newItem = {
      id: Date.now(),
      name: itemName,
      qty: quantity
    };

    onAddItem(newItem);
    alert("Successfully saved!");
    setItemname("");
    setQuantity("0");
  };

  return (
    <div>
      <h2>Add new item</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Item name: </label>
          <input type="text" value={itemName} onChange={(e) => setItemname(e.target.value)} />
          

          {errors.itemName && (
            <p style={{ color: "red", fontSize: "13px", marginTop: "5px" }}>
              ⚠️ {errors.itemName}
            </p>
          )}
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Quantity: </label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          
          {errors.quantity && (
            <p style={{ color: "red", fontSize: "13px", margin: "5px 0" }}>
              ⚠️ {errors.quantity}
            </p>
          )}
        </div>

        <button type="submit" style={{ marginTop: "15px" }}>Add</button>
      </form>
    </div>
  );
}