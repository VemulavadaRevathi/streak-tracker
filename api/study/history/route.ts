import { studyDates } from "@/lib/store";

export async function GET() {

  return Response.json({
    history: studyDates
  });

}