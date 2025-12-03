

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: {
     type: String,
    trim:true
  },
  email: { 
    type: String, 
    unique: true 
},
  password : {
    type: String,
    trim:true

  }
     
});


userSchema.pre("save", async function () {
  this.password = await bcrypt.hash(this.password, 10);
});
const User = mongoose.model("User", userSchema);

export default User;
