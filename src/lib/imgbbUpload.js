const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY;

/**
 * Converts an image File (PNG/JPG/WebP) to a WebP Blob using canvas.
 */
export function convertImageToWebP(file, quality = 0.85) {
    return new Promise((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
            URL.revokeObjectURL(objectUrl);

            const canvas = document.createElement("canvas");
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;

            const ctx = canvas.getContext("2d");
            if (!ctx) {
                reject(new Error("Canvas context could not be initialized."));
                return;
            }

            ctx.drawImage(img, 0, 0);

            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        reject(new Error("Failed to convert image to WebP."));
                        return;
                    }
                    const webpName = file.name.replace(/\.[^.]+$/, "") + ".webp";
                    resolve({ blob, fileName: webpName });
                },
                "image/webp",
                quality
            );
        };

        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error("Failed to load the selected image."));
        };

        img.src = objectUrl;
    });
}

/**
 * Converts a File to WebP, uploads it to imgbb, and returns the hosted URL.
 */
export async function uploadImageAsWebPToImgBB(file, quality = 0.85) {
    if (!IMGBB_API_KEY) {
        throw new Error("Missing VITE_IMGBB_API_KEY in environment variables.");
    }

    const { blob, fileName } = await convertImageToWebP(file, quality);

    const formData = new FormData();
    formData.append("image", blob, fileName);

    const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
        {
            method: "POST",
            body: formData,
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result?.error?.message || "Failed to upload image to imgbb.");
    }

    return result.data.display_url || result.data.url;
}