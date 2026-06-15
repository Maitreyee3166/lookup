const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const usermodelSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "manager", "employee"],
        required: true
    },
    departmentId:{
        type: Schema.Types.ObjectId,
        ref: "departmentmodel"  
    },
    salary: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: new Date()
    }
    
}, { 
    timestamps: true,
    versionKey: false

});


const UsermodelModel = mongoose.model("usermodel", usermodelSchema);

module.exports = UsermodelModel;