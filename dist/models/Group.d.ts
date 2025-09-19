import { Model } from 'sequelize';
import { GroupData } from '../types';
declare class Group extends Model<GroupData> implements GroupData {
    id: number;
    group_name: string;
    teacher_id: number;
}
export default Group;
//# sourceMappingURL=Group.d.ts.map