// src/api/StartupProfileApi.js

export async function getProfiles() {
    try {
        const res = await fetch("http://localhost:8000/api/profiles/");
        if (!res.ok) throw new Error("Profiles not fetched!");
        return await res.json();
    } catch (err) {
        alert(err.message);
        return [];
    }
}

export async function createProfile(profile) {
    try {
        const res = await fetch("http://localhost:8000/api/profiles/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(profile),
        });
        if (!res.ok) throw new Error("Profile not created!");
        return await res.json();
    } catch (err) {
        alert(err.message);
        return null;
    }
}


