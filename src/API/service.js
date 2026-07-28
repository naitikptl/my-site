import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3000/api",
});

async function getUserData(userId) {
  const response = await axios.get(`http://localhost:3000/api/users/${userId}`);
  return;
  response.data;
  console.log(response.data);
}
