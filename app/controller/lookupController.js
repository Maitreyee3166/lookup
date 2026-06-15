const Department = require("../models/departmentmodel");
const Project = require("../models/project");
const Task = require("../models/task");
const User = require("../models/usermodel");



class LookUpPracticeController {

    async createUser(req, res) {
        try {
            const { name, email, role, departmentId, salary } = req.body;

            const newUser = await User({ name, email, role, departmentId, salary });

            const result = await newUser.save();

            return res.status(201).json({
                success: true,
                message: "User created Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async createDepartment(req, res) {
        try {
            const { name, location } = req.body;

            const newDepartment = await Department({ name, location });

            const result = await newDepartment.save();

            return res.status(201).json({
                success: true,
                message: "Department created Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async createProject(req, res) {
        try {
            const { name, departmentId, budget, status } = req.body;

            const newProject = await Project({ name, departmentId, budget, status });

            const result = await newProject.save();

            return res.status(201).json({
                success: true,
                message: "Project created Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async createTask(req, res) {
        try {
            const { title, assignedTo, projectId, status, hoursWorked } = req.body;

            const newTask = await Task({ title, assignedTo, projectId, status, hoursWorked });

            const result = await newTask.save();

            return res.status(201).json({
                success: true,
                message: "Task created Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question1(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"
                },
                {
                    $project: {
                        name: 1,
                        "departments.name": 1
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question2(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"
                },
                {
                    $group: {
                        _id: "$departments.name",
                        totalUser: { $sum: 1 }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question3(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"
                },
                {
                    $group: {
                        _id: "$departments.name",
                        totalEmployee: { $sum: 1 }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question4(req, res) {
        try {

            const result = await Project.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"
                },
                {
                    $project: {
                        name: 1,
                        departments: 1
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question5(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "usermodels",
                        localField: "assignedTo",
                        foreignField: "_id",
                        as: "users",
                    },
                },
                {
                    $unwind: "$users"
                },
                {
                    $group: {
                        _id: "$users.name",
                        totalTask: { $sum: 1 }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question6(req, res) {
        try {

            const result = await Department.aggregate([

                {
                    $lookup: {
                        from: "usermodels",
                        localField: "_id",
                        foreignField: "departmentId",
                        as: "users",
                    },
                },
                {
                    $unwind: "$users"
                },
                {
                    $group: {
                        _id: "$name",
                        totalSalaryExpense: { $sum: "$users.salary" }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question7(req, res) {
        try {

            const result = await Project.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "department",
                    },
                },
                {
                    $unwind: "$department"
                },
                {
                    $match: {

                        status: "active"

                    }
                },
                {
                    $group: {
                        _id: "$department",
                        totalActiveProject: { $sum: 1 }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question8(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "usermodels",
                        localField: "assignedTo",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                {
                    $unwind: "$user"
                },
                {
                    $match: {

                        status: "completed"

                    }
                },
                {
                    $group: {
                        _id: "$user.name",
                        totalCompleteTask: { $sum: 1 }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question9(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "usermodels",
                        localField: "assignedTo",
                        foreignField: "_id",
                        as: "user",
                    },
                },
                {
                    $unwind: "$user"
                },
                {
                    $match: {

                        status: "completed"

                    }
                },
                {
                    $group: {
                        _id: "$user.name",
                        totalCompleteTask: { $sum: 1 }
                    }
                },
                {
                    $sort: {
                        totalCompleteTask: -1
                    }
                },
                {
                    $limit: 3
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question10(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "projects",
                        localField: "projectId",
                        foreignField: "_id",
                        as: "projects",
                    },
                },
                {
                    $unwind: "$projects"
                },
                {
                    $group: {
                        _id: "$projects._id",
                        totalhoursWorked: { $sum: "$hoursWorked" }
                    }
                },
                // {
                //     $sort: {
                //         totalCompleteTask: -1
                //     }                
                // },
                // {
                //     $limit: 3
                // }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question11(req, res) {
        try {

            const result = await Department.aggregate([

                {
                    $lookup: {
                        from: "projects",
                        localField: "_id",
                        foreignField: "departmentId",
                        as: "projects"
                    }
                },
                {
                    $unwind: "$projects"


                },
                {
                    $lookup: {
                        from: "usermodels",
                        localField: "_id",
                        foreignField: "departmentId",
                        as: "users"
                    }
                },
                {
                    $unwind: "$users"
                },
                {
                    $group: {
                        _id: "$name",
                        totalProjects: {
                            $push: "$projects.name"
                        },
                        totalUsers: {$push: "$users.name"},
                        
                        totalBudget: {
                            $sum: "$projects.budget"
                        }
                    }
                }
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question12(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "tasks",
                        localField: "_id",
                        foreignField: "assignedTo",
                        as: "tasks",
                    },
                },
                {
                    $unwind: {
                        path: "$tasks",
                        preserveNullAndEmptyArrays: true
                    }

                },
                {
                    $match: {
                        tasks: { $exists: false }
                    }
                }

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question13(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"

                },
                {
                    $group: {
                        _id: "$departments._id",
                        highestSalary: { $max: "$salary" }
                    }
                }

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question14(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "projects",
                        localField: "projectId",
                        foreignField: "_id",
                        as: "projects",
                    },
                },
                {
                    $unwind: "$projects"

                },
                {
                    $group: {
                        _id: "$projects.name",
                        totalTask: {$sum: 1},
                        hoursWorked: {$sum: "$hoursWorked"}
                    }
                },

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question16(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "tasks",
                        localField: "_id",
                        foreignField: "assignedTo",
                        as: "tasks",
                    },
                },
                {
                    $unwind: "$tasks"

                },
                {
                    $group: {
                        _id: "$name",
                        totalhoursWorked: { $sum: "$tasks.hoursWorked" },

                    }
                },

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question17(req, res) {
        try {

            const result = await User.aggregate([

                {
                    $lookup: {
                        from: "departmentmodels",
                        localField: "departmentId",
                        foreignField: "_id",
                        as: "departments",
                    },
                },
                {
                    $unwind: "$departments"

                },

                {
                    $group: {
                        _id: "$departments.name",
                        avgSalary: { $avg: "$salary" },

                    }
                },

                {
                    $match: {
                        avgSalary: { $gt: 50000 }
                    }
                },

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question18(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "projects",
                        localField: "projectId",
                        foreignField: "_id",
                        as: "projects",
                    },
                },
                {
                    $unwind: "$projects"

                },
                {
                    $lookup: {
                        from: "usermodels",
                        localField: "assignedTo",
                        foreignField: "_id",
                        as: "users",
                    },
                },
                {
                    $unwind: "$users"

                },
                {   
                    $group: {
                        _id: "$projects.name",
                        totalBudget: {$sum: "$projects.budget"},
                        totalHoursWorked: {$sum: "$hoursWorked"},
                        totalEmployee: {$sum: 1},


                    }
                },
            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async question19(req, res) {
        try {

            const result = await Task.aggregate([

                {
                    $lookup: {
                        from: "usermodels",
                        localField: "assignedTo",
                        foreignField: "_id",
                        as: "users",
                    },
                },
                {
                    $unwind: "$users"

                },
                {
                    $group: {
                        _id: "$users.name",
                        totalTask: { $sum: 1 },

                    }
                },
                {
                    $match: {
                        totalTask: { $gt: 1 }
                    }
                }

            ])

            return res.status(201).json({
                success: true,
                message: "Data gets Successfully",
                data: result
            })

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}


module.exports = new LookUpPracticeController()