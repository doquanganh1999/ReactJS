export default function User({ user, onOpenDetail }) {
    return (
        <button
            type="button"
            className="user"
            onClick={() => onOpenDetail(user)}
            aria-label={`Xem chi tiết ${user.fullname}`}
        >
            <img src={user.image} alt={user.fullname} />
            <h2>{user.fullname}</h2>
            <p className="user-code">{user.code}</p>
            <p>{user.title}</p>
            <p>{user.phone}</p>
            <p>{user.location}</p>
        </button>
    );
}
