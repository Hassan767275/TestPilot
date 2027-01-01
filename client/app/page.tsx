import Header from "./components/header";
import { createTest } from "./lib/api";
import TestTable from "./components/tests-table";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export default async function Home() {
  async function sendRequest(formData: FormData) {
    "use server";
    const clientIp = await getClientIp()
    const url = formData.get("url") as string;
    const response = await createTest(url, clientIp);

    if (response.status === 500) {
      throw new Error("Unable to create test")
    }

    revalidatePath('/')
  }

  async function getClientIp() {
    const h = await headers()

    const forwarded = h.get("x-forwarded-for") ?? ""
    const clientIp = forwarded.split(",")[0].trim() || "unknown"
    return clientIp
  }


  const clientIp = await getClientIp()
  const response = await fetch("http://localhost:8000/api/tests", {
    method: "GET",
    headers: {
      "content-type": "application/json",
      "x-client-ip": clientIp,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!
    }
  }); // make sure to pass in secret and ip to endpoint
  if (response.status === 500) {
    throw new Error("Unable to fetch data")
  }

  const { data } = await response.json();
  console.log(data)
  return (
    <>
      <Header />
      <main className="flex flex-col items-center text-center mt-5 sm:mt-15 w-full max-w-5xl mx-auto px-3">
        <h1 className="font-bold text-3xl sm:text-5xl mb-4 sm:mb-8">
          Test any web app by pasting its URL
        </h1>
        <h2 className="text-[#525252] text-base sm:mb-6 sm:text-lg">
          TestPilot sends an automated browser to your site and reports what it
          finds.
        </h2>
        <form className=" w-full max-w-5xl" action={sendRequest}>
          <label
            htmlFor="url"
            className="text-left block px-2 text-[#525252] mb-2 mt-4 sm:mt-0"
          >
            Website URL
          </label>
          <div className="border border-neutral-200 rounded-xl flex items-center bg-white pr-2">
            <input
              className="pl-2 flex-1 min-w-0 h-16 outline-none"
              type="url"
              id="url"
              name="url"
              placeholder="https://your-app.com"
              required
            ></input>
            <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-700">
              Run test
            </button>
          </div>
        </form>
        <TestTable data={data} />
      </main>
    </>
  );
}
