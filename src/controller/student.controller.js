import asyncHandler from "express-async-handler"

import ApiResponse from "../utils/ApiResponse.js";

import User from "../models/user.model.js";


const getAllStudents = asyncHandler(async (req, res) => {

    const students=[{ id: 1, name: "John Doe" }, { id: 2, name: "Jane Smith" }]

    res.status(200).json(new ApiResponse(200,  students,"Get all students",));




})


// add student details 


const addStudentDetails=asyncHandler(async(req,res)=>{

    const {name,email,phone,gender}=req.body;

    console.log(name,email,phone,gender);

    const user=await User.create({
        name,email,phone,gender

    })

    res.status(201).json(new ApiResponse(201,user,"Student details added successfully"))

})

// get all student details

const getAllStudentDetails=asyncHandler(async(req,res)=>{

    const students=await User.find();

    res.status(200).json(new ApiResponse(200,students,"Get all student details"))

})

// get single student details

const getSingleStudentDetail=asyncHandler(async(req,res)=>{

    const {id}=req.params;

    const student=await User.findById(id);

    if(!student){
        res.status(404).json(new ApiResponse(404,null,"Student not found"))
    }

    

})






export { getAllStudents,addStudentDetails,getAllStudentDetails ,getSingleStudentDetail};