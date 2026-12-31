import User from '../components/User';

export default function UserManagementPage({ users, onOpenDetail }) {
    return (
        <section className="user-list" aria-label="Danh sách nhân viên">
            {users.map((user) => (
                <User
                    key={user.code}
                    user={user}
                    onOpenDetail={onOpenDetail}
                />
            ))}
        </section>
    );
}
