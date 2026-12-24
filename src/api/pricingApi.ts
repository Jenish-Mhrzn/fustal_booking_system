import axios from "axios";

export const fetchPrice = async () => {
  try {
    const response = await axios.get(
      "http://localhost:3000/api/pricings"
    );

    return response.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
