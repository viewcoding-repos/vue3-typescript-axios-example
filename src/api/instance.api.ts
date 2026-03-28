import axios, {type AxiosInstance} from "axios";

export const instanceApi: AxiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/',
  timeout: 5000,
})
