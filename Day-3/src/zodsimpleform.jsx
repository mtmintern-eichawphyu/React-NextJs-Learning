// src/components/ZodForm.jsx
import { z } from 'zod';
 
const signupSchema = z.object({
    username: z.string().trim().min(3, "username must be at least 3 words!"),
    email: z.string().trim().email("email must be in correct form!"),
    password: z.string().min(6, "Password must be 6 characters!")
});
 
export default function ZodForm() {
 
    const handleRegister = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const rawData = {
            username: formData.get("username") || "",
            email: formData.get("email") || "",
            password: formData.get("password") || ""
        };
 
        console.log("Data to validate:", rawData);
 
        const validationResult = signupSchema.safeParse(rawData);
 
        if (!validationResult.success) {
            const errorMessages = validationResult.error.issues.map(issue => issue.message);
            alert("⚠️ Wrong Form Format -\n\n" + errorMessages.join("\n"));
            return;
        } else {
            console.log("Validation  Pass Data-", validationResult.data);
            alert("Success!!!");

        }
    };
 
    return (
        <div style={{ maxWidth: '350px', margin: '40px auto', padding: '20px', border: '2px solid #333', borderRadius: '8px', textAlign: 'left' }}>
            <h3 style={{ textAlign: 'center' }}>Zod Validation Test 📝</h3>
 
            <form onSubmit={handleRegister}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="username">Username:</label><br />
                    <input type="text" id="username" name="username" style={{ width: '100%', padding: '6px' }} />
                </div>
 
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="email">Email:</label><br />
                    <input type="text" id="email" name="email" style={{ width: '100%', padding: '6px' }} />
                </div>
 
                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="password">Password:</label><br />
                    <input type="password" id="password" name="password" style={{ width: '100%', padding: '6px' }} />
                </div>
 
                <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Register
                </button>
            </form>
        </div>
    );
}
 