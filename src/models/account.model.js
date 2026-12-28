const mongoose = require('mongoose')

const accountSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: [true,"Account must be associated with the User"],
        index: true
    },
    status:{
        type: String,
        enum:{
            values:[ "ACTIVE", "FROZEN", "CLOSED"],
            message:"Status can be either ACTIVE,FROZEN or CLOSED",
            
        },
        default:"ACTIVE"
    },
    currency:{
        type: String,
        required: [true, "Currency is required for creating an Account"],
        default: "INR"
    }
},{
    timestamps:true
})

// Compound Index for searching based on user and status in a database
accountSchema.index({ user: 1, status: 1 })

const accountModel = mongoose.model("account",accountSchema)

module.exports = accountModel