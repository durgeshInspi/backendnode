import {Router} from "express"


const router = Router();

import {getAllStudents, addStudentDetails,getAllStudentDetails,getSingleStudentDetail} from "../controller/student.controller.js";

router.route("/me").get(getAllStudents);

router.route("/addStudent").post(addStudentDetails)

router.route("/getAllStudent").get(getAllStudentDetails)

router.route("/getSingleStudent/:id").get(getSingleStudentDetail)



export default router;






