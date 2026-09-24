import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const imagesDirectory = path.join(
      process.cwd(),
      "public",
      "images"
    );

    // If the images folder doesn't exist,
    // simply return an empty list.
    if (!fs.existsSync(imagesDirectory)) {
      return NextResponse.json(
        { images: [] },
        { status: 200 }
      );
    }

    const files = fs.readdirSync(imagesDirectory);

    /*
     * Only match files that ACTUALLY exist in /public/images
     *
     * Accepted:
     * Completed 1.jpg
     * Completed 2.jpg
     * Completed 3.jpg
     * Completed 4.jpg
     * Completed 1.jpeg
     * Completed 1.png
     * Completed 1.webp
     *
     * Anything that doesn't physically exist in the folder
     * will never be returned.
     */
    const completedFiles = files
      .filter((file) =>
        /^Completed\s+\d+\.(jpg|jpeg|png|webp)$/i.test(
          file
        )
      )
      .sort((a, b) => {
        const numberA = parseInt(
          a.match(/\d+/)?.[0] ?? "0",
          10
        );

        const numberB = parseInt(
          b.match(/\d+/)?.[0] ?? "0",
          10
        );

        return numberA - numberB;
      });

    const images = completedFiles.map(
      (file) =>
        `/images/${encodeURIComponent(file)}`
    );

    return NextResponse.json(
      { images },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "Failed to load completed event posters:",
      error
    );

    return NextResponse.json(
      { images: [] },
      { status: 200 }
    );
  }
}