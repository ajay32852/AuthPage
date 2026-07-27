export const commonAPI = async (reqMethod, url, reqBody, reqHeader = {}) => {
  // Set default headers
  const defaultHeaders = {
      'Content-Type': 'application/json',
      ...reqHeader,
  };

  const reqConfig = {
      method: reqMethod,
      headers: defaultHeaders,
      body: JSON.stringify(reqBody), // Convert the body to JSON
  };

  // Log the entire reqConfig object
  console.log("Request Configuration:", JSON.stringify(reqConfig, null, 2)); // Pretty print the reqConfig

  try {
      const response = await fetch(url, reqConfig);

      // Check if the response is ok (status in the range 200-299)
      if (!response.ok) {
          const errorData = await response.json();
          return {
              status: response.status,
              data: errorData,
          };
      }

      const result = await response.json(); // Parse the JSON response
      return result;
  } catch (err) {
      console.error(err.message);
      return {
          status: 500,
          data: { message: 'An error occurred' },
      };
  }