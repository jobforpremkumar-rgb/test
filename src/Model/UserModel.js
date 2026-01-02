import mongoose from "mongoose";

const UserShema = {
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
  },
  address: {
    type: String,
    require: true,
  },
};

export default mongoose.model("Users", UserShema);
