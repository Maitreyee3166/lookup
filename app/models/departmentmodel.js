const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const departmentmodelSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    }
}, { 
    timestamps: true,
    versionKey: false

});


const DepartmentmodelModel = mongoose.model("departmentmodel", departmentmodelSchema);

module.exports = DepartmentmodelModel;