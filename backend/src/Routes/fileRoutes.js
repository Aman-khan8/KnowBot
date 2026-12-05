import express from "express"
import upload from "../Middlewares/multerUpload.js"
import uploadFile from "../Controller/uploadFileController.js"
import deleteFile from "../Controller/deleteFileController.js"
import getDocuments from "../Controller/getDocumentsController.js"
import viewDocument from "../Controller/ViewDocumentController.js"
import updateDocument from "../Controller/updateDocumentController.js"
import protect from "../Middlewares/validateRequest.js"
const router = express.Router()

router.post("/upload/:id",protect,upload.single("document"),uploadFile)
router.delete("/delete/:id",protect,deleteFile)
router.get("/getdocuments",protect,getDocuments)
router.post("/geturl",protect,viewDocument)
router.patch("/updatedocument",protect,updateDocument)
export default router