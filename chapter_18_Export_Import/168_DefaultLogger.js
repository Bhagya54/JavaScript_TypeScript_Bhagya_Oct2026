//default export - overall for this file there will be only 1 default export
export default function log(message) {
    console.log("Default Logger-[LOG]:", message)
}

//named export
export function log2(message) {
    console.log("[LOG]:", message)
}