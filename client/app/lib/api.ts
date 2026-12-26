import "server-only";
export async function createTest(url: string, clientIp: string) {
  const response = await fetch("http://localhost:8000/api/tests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-ip": clientIp,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!
    },
    body: JSON.stringify({
      url,
    }),
  });
  return response;
}
// ensure that other functions that make requests to backend also pass in the ip and secret