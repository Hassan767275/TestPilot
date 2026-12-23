import "dotenv/config";
import { Worker } from "bullmq";
import IORedis from "ioredis";
import { testSite } from "./testSite";
import { updateStatus } from "./db/testsTable";
import { insertFindings } from "./db/findingsTable";
import { generateReport } from "./generateReport";

const connection = new IORedis({
  host: process.env.REDIS_HOST ?? "localhost",
  maxRetriesPerRequest: null,
});

new Worker(
  "tests",
  async (job) => {
    const testResults = await testSite(job.data);

    if (!testResults) {
      return;
    }

    let response;
    try {
      response = await generateReport(testResults);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
      return await updateStatus(job.data.id, "error");
    }

    if (response.output_parsed) {
      try {
        const finding = {
          testId: job.data.id,
          severity: response.output_parsed.severity,
          url: job.data.url,
          report: response.output_parsed.report,
          screenshotPath:
            typeof testResults !== "string" ? testResults.screenshotPath : null,
        };

        await insertFindings(finding);

        if (typeof testResults === "string") {
          return await updateStatus(job.data.id, "failed");
        } else if (testResults.status === undefined) {
          return await updateStatus(job.data.id, "failed");
        } else if (testResults.status >= 400) {
          return await updateStatus(job.data.id, "failed");
        }
        return await updateStatus(job.data.id, "complete");
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
        return await updateStatus(job.data.id, "error");
      }
    } else {
      return await updateStatus(job.data.id, "error");
    }
  },
  { connection },
);
