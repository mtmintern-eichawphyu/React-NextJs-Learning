// 📜 Survey Form Component
import { useState } from "react";
import { z } from "zod";

const SurveySchema = z.object({
  username: z.string().min(3, "Username should have at least 3 alphabets "),
  email: z.string().email("Email should have email format"),
  password: z.string().min(6, "Password must have at least 6 characters"),
  phone: z.string().min(9, "Phone number must have at least 9 characters") 
});

export function SurveyForm({ formData }) { 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const surveyData = { username, password, email, phone };
    
    const result = SurveySchema.safeParse(surveyData);

    if (!result.success) {
        const errorMessages = result.error.issues.map(issue => issue.message);
        alert("⚠️ Wrong Form Fromat-\n\n" + errorMessages.join("\n"));
        return;
    } else {
        alert("Success!!!");
        
        if (formData) {
          formData(surveyData);
        }
    }
    
    // Input တွေ ရှင်းမယ်
    setUsername("");
    setPassword("");
    setEmail("");
    setPhone("");
  };

  return (
    <div>
      <header>
        <h2>Survey Form</h2>
      </header>
      <form onSubmit={handleFormSubmit}>
        <label>Username: </label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        <br />
        <label>Password: </label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />
        <label>Email: </label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
        <label>Phone: </label>
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <br />
        <button type="submit" style={{ marginTop: "10px" }}>Save</button>
      </form>
    </div>
  );
}