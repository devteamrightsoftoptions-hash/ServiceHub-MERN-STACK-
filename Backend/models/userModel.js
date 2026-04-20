import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password: {
        type:String,
        required:true
    },
    role: {
      type: String,
      enum: ["admin", "user", "worker", "customer"],
      default: "user"
    },
    phone: {
        type: String,
        trim: true
    },
    profileImage: {
        type: String
    }


},{
timestamps:true
}
)
export default mongoose.model("User",userSchema)