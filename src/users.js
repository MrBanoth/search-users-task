import { useState, useEffect } from 'react';
import axios from 'axios';

function Users() {
    const [users, setUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]); // store full dataset
    let SearchTyped = "";

    useEffect(() => {
        async function getData() {
            let response = await axios.get('https://dummyjson.com/users');
            setUsers(response.data.users);
            setAllUsers(response.data.users); // keep original
        }
        getData();
    }, []);

    function handleOnchange(e) {
        SearchTyped = e.target.value;

        if (SearchTyped === "") {
            // If search box is empty, restore original list
            setUsers([...allUsers]);
            return;
        }

        const filteredUsers = allUsers.filter(user =>
            user.firstName.toLowerCase().includes(SearchTyped.toLowerCase())
        );

        setUsers([...filteredUsers]);
    }

    return (
        <div className="container">
            <div className="row mt-3 text-center">
                <div>
                    <h1 className="mb-4">Users</h1>
                    <input
                        type="text"
                        onChange={handleOnchange}
                        className="shadow-sm mb-3 rounded p-2 form-control"
                        placeholder="Search by name"
                    />
                </div>
                <div className="col">
                    <table className="table table-bordered table-striped shadow-sm">
                        <thead>
                            <tr>
                                <th>UserId</th>
                                <th>Name</th>
                                <th>EmailId</th>
                                <th>Gender</th>
                                <th>Age</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.firstName} {user.lastName}</td>
                                    <td>{user.email}</td>
                                    <td>{user.gender}</td>
                                    <td>{user.age}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Users;
