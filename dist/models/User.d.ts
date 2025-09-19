import { Model } from 'sequelize';
import { UserData } from '../types';
declare class User extends Model<UserData> implements UserData {
    id: number;
    first_name: string;
    last_name: string;
    password: string;
    contact: string;
    roles: 1 | 2;
}
export default User;
//# sourceMappingURL=User.d.ts.map