import React, { useState } from "react";
import { createProfile } from "../../api/StartupProfileApi";

export default function StartupProfileForm() {
    const [form, setForm] = useState({
        problem_statement: "",
        target_customers: "",
        product_description: "",
        key_differentiator: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const resp = await createProfile(form);
        if (resp) {
            alert("Profile created!");
            setForm({
                problem_statement: "",
                target_customers: "",
                product_description: "",
                key_differentiator: ""
            }); // form reset
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{marginBottom: "20px"}}>
            <input name="problem_statement" placeholder="Problem Statement" value={form.problem_statement} onChange={handleChange} /><br />
            <input name="target_customers" placeholder="Target Customers" value={form.target_customers} onChange={handleChange} /><br />
            <input name="product_description" placeholder="Product Description" value={form.product_description} onChange={handleChange} /><br />
            <input name="key_differentiator" placeholder="Key Differentiator" value={form.key_differentiator} onChange={handleChange} /><br />
            <button type="submit">Create Profile</button>
        </form>
    );
}
