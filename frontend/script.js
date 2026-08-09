async function generatePlan() {

    const destination =
        document.getElementById("destination").value;

    const days =
        Number(document.getElementById("days").value);

    const budget =
        Number(document.getElementById("budget").value);

    const travelType =
        document.getElementById("travelType").value;

    const interests =
        document.getElementById("interests").value;


    const output =
        document.getElementById("output");

    const loading =
        document.getElementById("loading");


    // Validation

    if (!destination || !days || !budget || !interests) {

        alert("Please fill all fields.");

        return;
    }


    // Show loading

    loading.style.display = "block";

    output.innerHTML = "";


    try {

        const response = await fetch("/api/plan", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                destination: destination,

                days: days,

                budget: budget,

                travel_type: travelType,

                interests: interests

            })

        });


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.detail || "Unable to generate travel plan"
            );

        }


        // Hide loading

        loading.style.display = "none";


        // Display result

        output.innerHTML = `

            <div class="result-card">

                <h2>🌍 Your AI Travel Plan</h2>

                <div class="trip-info">

                    <p>
                        <strong>📍 Destination:</strong>
                        ${data.destination}
                    </p>

                    <p>
                        <strong>📅 Duration:</strong>
                        ${data.days} Days
                    </p>

                    <p>
                        <strong>💰 Budget:</strong>
                        ₹${data.budget}
                    </p>

                    <p>
                        <strong>👥 Travel Type:</strong>
                        ${data.travel_type}
                    </p>

                    <p>
                        <strong>❤️ Interests:</strong>
                        ${data.interests}
                    </p>

                </div>


                <div class="travel-plan">

                    <pre>${data.travel_plan}</pre>

                </div>

            </div>

        `;


    } catch (error) {

        loading.style.display = "none";


        output.innerHTML = `

            <div class="error">

                ❌ Error: ${error.message}

            </div>

        `;

    }

}