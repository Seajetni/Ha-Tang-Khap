import axios from "axios";

export const makeRequest = axios.create({
    baseURL: "http://localhost:1337/api",
    headers: {
        Authorization: '6bf6fcf12c7fe5e5105753400ee74f50b485b599444dc8381303642686c4de9ef060479c6d228c5d2b4a7001a8e900f83e56f97c2ce23eb737a389c4b50358bffb6d38c708b21caa2bf556cb60657a1af65867093c4bdfde826a311804e12c2b86bae4947b27171fe9e0e0b1528ec3096f1e02794a1b315d5c3aefc1ec96b507' // Replace with your token
      }
});