import bcrypt from "bcryptjs";

const verifyPassword = async (password:any , hashedPassword:any) => {
  try {

    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (err:any) {
    throw new Error("Error while verifying password: " + err.message);
  }
};

export default verifyPassword;