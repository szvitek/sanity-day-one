import { createClient } from "next-sanity";

export const client = createClient({
    projectId: "i32vi5pc",
    dataset: "production",
    apiVersion: "2025-07-09",
    useCdn: false,
});