import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/uploads");
  },
  filename: function (req, file, cb) {
    const uniqueName = `${req.params.id}_${Date.now()}_${Math.floor(Math.random() * 1e3)}_${file.originalname}`;
    cb(null, uniqueName);
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 1 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname !== "product") {
      return cb(new Error("Invalid file field. Use 'product' as key."));
    }else{
        cb(null,true)
    }
  },
});

export const checkFileRequired = (req: any, res: any, next: any) => {
  if (!req.file) {
    return res.status(400).send({
      status: false,
      message: "File is required",
      data: [],
    });
  }
  next();
};
