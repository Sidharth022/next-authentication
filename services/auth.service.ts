import bcrypt from "bcrypt";
import { UserModel } from "@/models/user.model";
import { signToken } from "@/lib/jwt";

export const AuthService = {
  async signup(data: any) {
    const exists = await UserModel.findByEmail(data.email);
    // if (exists) throw new Error("User already exists Data is" );
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const userId = await UserModel.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });
    return { id: userId, email: data.email };
  },
  
  async login(email: string, password: string) {
    const call : any = await UserModel.findByEmail(email);
    const user = call[0];
    if (!user) throw new Error("Invalid credentials");
   
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Invalid credentials");

    const token = signToken({ id: user.id, email: user.email });
    return { token, user: { id: user.id, name: user.name } };
  },
};
