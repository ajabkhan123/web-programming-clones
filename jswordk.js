// 1. Define the URL of your server endpoint
const serverUrl = "https://your-backend-api.com/submit-address"; // Replace with your actual API endpoint

// 2. Prepare the data you want to send (e.g., an address object)
const addressData = {
  street: "123 Main Street",
  city: "Lahore",
  state: "Punjab",
  zipCode: "54000",
  country: "Pakistan",
};

// 3. Convert the data to a JSON string
//    JSON.stringify() is essential when sending JSON data in the body
const jsonData = JSON.stringify(addressData);

// 4. Make the POST request using fetch
fetch(serverUrl, {
  method: "POST", // Specify the HTTP method
  headers: {
    "Content-Type": "application/json", // Tell the server we're sending JSON
    // Add other headers if needed, e.g., for authentication:
    // 'Authorization': 'Bearer YOUR_AUTH_TOKEN'
  },
  body: jsonData, // Attach the JSON string as the request body
})
  .then((response) => {
    // 5. Check if the request was successful (status code 2xx)
    if (!response.ok) {
      // If response.ok is false, it means an HTTP error occurred (e.g., 404, 500)
      // You might want to throw an error to catch it in the .catch block
      return response.json().then((errorData) => {
        throw new Error(
          `HTTP error! Status: ${response.status}, Details: ${JSON.stringify(
            errorData
          )}`
        );
      });
    }
    // 6. Parse the response body as JSON
    //    If the server doesn't return JSON, use response.text() or just omit this.
    return response.json();
  })
  .then((data) => {
    // 7. Handle the successful response from the server
    console.log("Address successfully sent!", data);
    // You can update your UI here, show a success message, etc.
  })
  .catch((error) => {
    // 8. Handle any errors that occurred during the fetch operation or in the .then blocks
    console.error("Error sending address:", error);
    // You can show an error message to the user here
  });

// Example of sending form data (less common with modern APIs, but useful for some cases)
/*
const formData = new URLSearchParams();
formData.append('street', '456 Side Road');
formData.append('city', 'Karachi');
// ... add more fields

fetch(serverUrl, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded', // Different Content-Type
    },
    body: formData.toString() // Convert URLSearchParams to string
})
.then(response => response.json())
.then(data => console.log('Form data sent!', data))
.catch(error => console.error('Error sending form data:', error));
*/
