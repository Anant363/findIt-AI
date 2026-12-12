import multer from "multer";

const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const storage = multer.memoryStorage();

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 5
    },

    fileFilter: (req, file, callback) => {
        if (!allowedMimeTypes.includes(file.mimetype)) {
            const error = new Error(
                "Only JPEG, PNG and WebP images are allowed"
            );

            error.statusCode = 400;

            return callback(error);
        }

        callback(null, true);
    }
});

const uploadImages = (req, res, next) => {
    upload.array("images", 5)(req, res, (error) => {
        if (error) {
            if (error instanceof multer.MulterError) {
                const uploadError = new Error(
                    error.code === "LIMIT_FILE_SIZE"
                        ? "Each image must be 5 MB or smaller"
                        : "Invalid upload. Maximum 5 images are allowed"
                );

                uploadError.statusCode =
                    error.code === "LIMIT_FILE_SIZE" ? 413 : 400;

                return next(uploadError);
            }

            return next(error);
        }

        if (!req.files || req.files.length === 0) {
            const uploadError = new Error(
                "At least one image must be uploaded"
            );

            uploadError.statusCode = 400;

            return next(uploadError);
        }

        next();
    });
};

export default uploadImages;
