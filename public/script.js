const API_URL = "http://localhost:3000/flags";

async function fetchFeatures() {

    const response = await fetch(API_URL);

    const data = await response.json();

    const featureList = document.getElementById("featureList");

    featureList.innerHTML = "";

    data.forEach(feature => {

        const div = document.createElement("div");

        div.className = "feature";

        div.innerHTML = `
            <span>
                ${feature.feature_name} 
                (${feature.enabled ? "Enabled" : "Disabled"})
            </span>

            <div>
                <button onclick="toggleFeature(${feature.id}, ${feature.enabled})">
                    Toggle
                </button>

                <button onclick="deleteFeature(${feature.id})">
                    Delete
                </button>
            </div>
        `;

        featureList.appendChild(div);
    });
}

async function addFeature() {

    const featureName = document.getElementById("featureName").value;

    if (!featureName) {
        alert("Enter feature name");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            feature_name: featureName,
            enabled: 1
        })
    });
    alert("Feature Added Successfully");

    document.getElementById("featureName").value = "";

    fetchFeatures();
}

async function toggleFeature(id, currentStatus) {

    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            enabled: currentStatus ? 0 : 1
        })
    });
    alert("Feature Updated");

    fetchFeatures();
}

async function deleteFeature(id) {

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    alert("Feature Deleted");

    fetchFeatures();
}

fetchFeatures();

async function loginUser() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:3000/flags/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.json();

    console.log(data);

    if (response.ok) {
        alert("Login successful");
        document.getElementById("featureControls").style.display = "block";
    } else {
        alert(data.message || "Login failed");
    }
}