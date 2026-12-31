export default function UserDetail({user, onClose}) {
    if (!user) {
        return null;
    }

    const sections = [
        ['Quá trình học tập', user.education],
        ['Quá trình làm việc', user.workExperience],
        ['Thành tích', user.achievements]
    ];

    return (
        <div
            className="popup-overlay"
            onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
            <div
                className="user-detail"
                role="dialog"
                aria-modal="true"
                aria-labelledby="user-detail-title"
            >
                <button
                    type="button"
                    className="popup-close"
                    onClick={onClose}
                    aria-label="Đóng popup"
                >
                    &times;
                </button>

                <img src={user.image} alt={user.fullname}/>
                <h2 id="user-detail-title">{user.fullname}</h2>
                <p className="user-detail-code">{user.code}</p>
                <p><strong>Chức vụ:</strong> {user.title}</p>
                <p><strong>Điện thoại:</strong> {user.phone}</p>
                <p><strong>Địa điểm:</strong> {user.location}</p>

                {sections.map(([title, items]) => (
                    <section key={title}>
                        <h3>{title}</h3>
                        <ul>
                            {items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    );
}