import { db } from "@/lib/db";

export const UserModel =  {
    async create(user :any) {
        const [result] =  await db.execute(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [user.name, user.email, user.password]
        );
        return result;
    },
    async findByEmail(email :string) {
        const [result] =  await db.execute(
            'SELECT * FROM users WHERE email = ? LIMIT 1',
            [email]
        );
        return result;
    },
    
    async findById(id :number) {
        const [result] =  await db.execute(
            'SELECT * FROM users WHERE id = ? LIMIT 1',
            [id]
        );
        return result;
    }
}