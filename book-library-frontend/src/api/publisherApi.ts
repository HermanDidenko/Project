import axios from "./axios";

export const publisherApi = {
    getAll: () => axios.get("/publishers"),
    add: (name: string) =>
        axios.post("/publishers", { name }),
};