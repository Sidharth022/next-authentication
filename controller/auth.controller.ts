import { AuthService } from "@/services/auth.service";

export const AuthController = {
    signup : (body :any) => AuthService.signup(body),
    login : (body :any) => AuthService.login(body.email, body.password),
}