
import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

export const uploadDirectory = fileURLToPath(
    new URL("../../uploads/", import.meta.url)
);

export const storeImages = async (files) => {
    await fs.mkdir(uploadDirectory, { recursive: true });

    const storedPaths = [];

    try {
        for (const file of files) {
            const filename = `${randomUUID()}.webp`;

            let processedImage;

            try {
                processedImage = await sharp(file.buffer, {
                    limitInputPixels: 40_000_000
                })
                    .rotate()
                    .resize({
                        width: 1600,
                        height: 1600,
                        fit: "inside",
                        withoutEnlargement: true
                    })
                    .webp({
                        quality: 80
                    })
                    .toBuffer();
            } catch {
                const error = new Error(
                    "One or more uploaded files are not valid images"
                );

                error.statusCode = 400;

                throw error;
            }

            await fs.writeFile(
                path.join(uploadDirectory, filename),
                processedImage,
                { flag: "wx" }
            );

            storedPaths.push(`/uploads/${filename}`);
        }

        return storedPaths;
    } catch (error) {
        await deleteStoredImages(storedPaths);
        throw error;
    }
};

export const deleteStoredImages = async (imagePaths) => {
    for (const imagePath of imagePaths) {
        const filename = path.basename(imagePath);

        if (
            imagePath !== `/uploads/${filename}` ||
            !/^[a-f0-9-]+\.webp$/i.test(filename)
        ) {
            continue;
        }

        try {
            await fs.unlink(
                path.join(uploadDirectory, filename)
            );
        } catch (error) {
            if (error.code !== "ENOENT") {
                throw error;
            }
        }
    }
};
