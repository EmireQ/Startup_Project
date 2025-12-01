// src/components/StartupProfile/StartupProfileList.js
import React, { useEffect, useState } from "react";
import { getProfiles } from "../../api/StartupProfileApi";

export default function StartupProfileList() {
    const [profiles, setProfiles] = useState([]);

    useEffect(() => {
        getProfiles().then(data => setProfiles(data));
    }, []);

     return (
        <div>
            <h2>Startup Profiles</h2>
            {profiles.map(profile => (
                <div key={profile.id} style={{border: "1px solid #eee", margin: "10px", padding: "10px"}}>
                    <p><strong>Problem:</strong> {profile.problem_statement}</p>
                    <p><strong>Customers:</strong> {profile.target_customers}</p>
                    <p><strong>Product:</strong> {profile.product_description}</p>
                    <p><strong>Key Difference:</strong> {profile.key_differentiator}</p>
                </div>
            ))}
        </div>
    );
}