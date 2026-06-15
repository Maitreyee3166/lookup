const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const projectSchema = Schema({

    name: {
        type: String,
        require: true
    },
    departmentId: {
        type: Schema.Types.ObjectId,
        ref: "departmentmodel"  
    },
    budget: {
        type: Number,
        require: true
    },
    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active",
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    createOn: {
        type: Date,
        default: new Date()
    },
    updateOn: {
        type: Date,
        default: new Date()
    }
})

const projectModel = mongoose.model("project", projectSchema);

module.exports = projectModel;