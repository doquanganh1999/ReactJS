import './Avatar.css';
const user = {
    imgsrc: './avatar/circle-black.png',
    fullname: 'Nguyễn Văn Nguyên',
    birthday: '10-10-2000'
};
function Avatar() {
    return (
        <>
            <div>
                <img className='avatar-img' src={user.imgsrc} alt={user.fullname} />
                <h3>{user.fullname}</h3>
                <p>{user.birthday}</p>
            </div>
        </>
    );
}
export default Avatar;
