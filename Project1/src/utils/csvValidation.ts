import { REQUIRED_HEADERS } from "./constants";

export function validateHeaders(headers: string[]) {
    const missing = REQUIRED_HEADERS.filter(
        h=> !headers.includes(h)
    )

    if(missing.length >0) {
        throw new Error(
            `Missing required columns: ${missing.join(", ")}`
        );
    }
}