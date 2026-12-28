interface ImgBBResponse {
  success: boolean;
  status: number;
  data?: {
    url: string;
    display_url: string;
    delete_url: string;
  };
  error?: {
    message?: string;
  };
}

export async function uploadProfileImage(
  imageBuffer: Buffer,
  originalName: string
): Promise<string> {
  const apiKey = process.env.IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("Image upload service is not configured.");
  }

  const formData = new FormData();

  formData.append("image", imageBuffer.toString("base64"));
  formData.append("name", originalName.replace(/\.[^/.]+$/, ""));

  const endpoint = new URL("https://api.imgbb.com/1/upload");
  endpoint.searchParams.set("key", apiKey);

  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      body: formData,
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new Error("Unable to connect to the image hosting service.");
  }

  let result: ImgBBResponse;

  try {
    result = (await response.json()) as ImgBBResponse;
  } catch {
    throw new Error("The image hosting service returned an invalid response.");
  }

  if (!response.ok || !result.success || !result.data?.url) {
    throw new Error(
      result.error?.message || "The image could not be uploaded."
    );
  }

  return result.data.url;
}
