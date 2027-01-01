import Header from "@/app/components/header";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import getClientIp from "@/app/lib/get-client-ip";

export default async function Page(props: {
  params: Promise<{ test_id: string }>;
}) {
  const params = await props.params;
  const id = params.test_id;

  const clientIP = await getClientIp()
  const response = await fetch(`http://localhost:8000/api/tests/${id}/results`, {
    method: "GET",
    headers: {
      "x-client-ip": clientIP,
      "x-internal-secret": process.env.INTERNAL_API_SECRET!
    }
  }); // make sure to pass in secret and ip to endpoint

  if (response.status === 404 || response.status === 400) {
    notFound();
  }
  if (!response.ok) {
    throw new Error("Unable to retrieve findings");
  }

  const result = await response.json();
  const { severity, url, report, screenshotPath } = result.findings;
  const severityFormatted = severity[0].toUpperCase() + severity.slice(1);

  return (
    <>
      <Header />
      <div className="mt-20 max-w-5xl w-full mx-auto px-3 ">
        <h1 className="font-bold text-xl">
          Report for:{" "}
          <a href={url} className="font-normal text-blue-600 underline">
            {url}
          </a>
        </h1>
        <p className="mt-3 font-bold">Severity: {severityFormatted}</p>
        <p className="mt-4 font-bold">Report:</p>
        <div className="prose prose-code:before:content-none prose-code:after:content-none">
          <Markdown>{report}</Markdown>
        </div>
        {screenshotPath && <div>
          <p className="mt-4 mb-2 font-bold">Screenshot:</p>
          <Zoom>
            <Image
              src={`http://localhost:8000${screenshotPath}`}
              alt="Image of the tested site"
              className="pb-5"
              width={1280}
              height={720}
            />
          </Zoom>
        </div>}
      </div>
    </>
  );
}
