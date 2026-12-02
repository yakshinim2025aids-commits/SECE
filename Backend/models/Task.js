const moongose=require("mongoose");
const taskSchema=moongose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        default:""
    },
    status:{
        type:String,
        enum:["pending","completed","progress","in-progress"],
        default:"pending"
    },
    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
    },
    
    user:{
    type:moongose.Schema.Types.ObjectId,
    ref:"User",
    required:true
   }
},
{
    timestamp:true
},

)

module.exports=moongose.model('Task',taskSchema)