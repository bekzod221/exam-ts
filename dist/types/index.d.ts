type UserRoleType = 1 | 2;
interface UserData {
    id?: number;
    first_name: string;
    last_name: string;
    password: string;
    contact: string;
    roles: UserRoleType;
}
interface TeacherData {
    id?: number;
    user_id: number;
}
interface StudentData {
    id?: number;
    user_id: number;
}
interface GroupData {
    id?: number;
    group_name: string;
    teacher_id: number;
}
interface GroupStudentData {
    student_id: number;
    group_id: number;
}
interface NewUserData {
    first_name: string;
    last_name: string;
    password: string;
    contact: string;
    roles: UserRoleType;
}
interface UserUpdateData {
    first_name?: string;
    last_name?: string;
    password?: string;
    contact?: string;
}
interface NewGroupData {
    group_name: string;
    teacher_id: number;
}
interface GroupUpdateData {
    group_name?: string;
    teacher_id?: number;
}
interface StudentGroupAssignment {
    student_id: number;
    group_id: number;
}
interface StudentGroupRemoval {
    student_id: number;
    group_id: number;
}
export { UserRoleType, UserData, TeacherData, StudentData, GroupData, GroupStudentData, NewUserData, UserUpdateData, NewGroupData, GroupUpdateData, StudentGroupAssignment, StudentGroupRemoval };
//# sourceMappingURL=index.d.ts.map