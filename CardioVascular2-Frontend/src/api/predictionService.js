/**
 * predictionService.js
 * 
 * Handles API communication with the backend.
 * Until the actual backend URL is provided, this service will mock the response 
 * to demonstrate the loading states, error handling, and success UI.
 */

// Replace this with your actual Python/ASP.NET/Node backend URL
const API_URL = 'http://localhost:5000/api/predict';

export const predictCardioRisk = async (patientData) => {
    // --- MOCK IMPLEMENTATION ---
    // We simulate a network delay of 2 seconds
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                // Validate payload structure (simulate backend 400 response)
                if (!patientData.age || !patientData.ap_hi || !patientData.ap_lo) {
                    throw new Error("Missing critical medical parameters.");
                }

                // Mock a 15% chance of a "network error" for demonstration of error handling
                if (Math.random() < 0.15) {
                    throw new Error("Failed to connect to the prediction server. Please try again.");
                }

                // Mock prediction based on simple threshold logic (this will be replaced by your ML model)
                const isHighRisk = patientData.ap_hi > 140 || patientData.cholesterol >= 2;

                resolve({
                    success: true,
                    prediction: isHighRisk ? 1 : 0,
                    risk_level: isHighRisk ? "High Risk" : "Normal",
                    message: "Prediction successful based on provided cardiovascular parameters."
                });
            } catch (err) {
                reject(err);
            }
        }, 2000);
    });

    // --- ACTUAL API IMPLEMENTATION (Uncomment when ready) ---
    /*
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData)
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error occurred during prediction');
      }
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
    */
};
