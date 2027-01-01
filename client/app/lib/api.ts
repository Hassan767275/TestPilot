import "server-only";
export async function createTest(url: string, clientIp: string) {
  const response = await fetch("http://localhost:8000/api/tests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-client-ip": clientIp,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!,
    },
    body: JSON.stringify({
      url,
    }),
  });
  return response;
}

export async function getTestResults(id: string, clientIp: string) {
  return await fetch(`http://localhost:8000/api/tests/${id}/results`, {
    method: "GET",
    headers: {
      "x-client-ip": clientIp,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!,
    },
  });
}

export async function getTests(clientIp: string) {
  return await fetch("http://localhost:8000/api/tests", {
    method: "GET",
    headers: {
      "x-client-ip": clientIp,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!,
    },
  });
}
