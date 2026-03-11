export default function UserItem({ userName, email }) {
    return (
        <div>
            <p>Name: {userName}</p>
            <p>Email: {email}</p>
        </div>
    );
}