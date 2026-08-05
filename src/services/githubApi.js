import axios from "axios";
export const getData = async () => {
  const response = await axios.get(
    "https://api.github.com/search/repositories?q=react",
  );
  return response.data.items;
};
