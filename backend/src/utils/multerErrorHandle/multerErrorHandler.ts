import multer from "multer";

export const multerErrorHandler = (err:any, req:any, res:any, next:any) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        status: false,
        message: req.expectedFileField ? `Invalid file key. Use '${req.expectedFileField}' as file key`:"Unexpected file field",
        data: [],
      });
    }

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        status: false,
        message: "File size must be less than 1MB",
        data: [],
      });
    }
  }

  next(err);
};
