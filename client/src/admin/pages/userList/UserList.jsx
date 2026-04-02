import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import axios from "axios";
import './userList.css'
import { DataGrid } from '@mui/x-data-grid';
import { useNavigate } from "react-router-dom";

const UserList = () => {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate()

    const handleBackButtonClick = () => {
        navigate("/dashboard")
      };

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("http://localhost:8888/users");
                setUsers(response.data);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };

        fetchUsers();
    }, []);

    const handleDelete = async (userId) => {
        try {
            await axios.delete(`http://localhost:8888/delete/${userId}`);
            // After successful deletion, update the state to reflect the changes
            setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId));
        } catch (error) {
            console.error("Error deleting user:", error);
        }
    };

    const columns = [
        { field: "_id", headerName: "ID", width: 90 },
        { field: 'email', headerName: 'Email', flex: 1 },
        {
            field: 'delete',
            headerName: 'Delete',
            sortable: false,
            width: 90,
            renderCell: (params) => (
                <button onClick={() => handleDelete(params.row._id)}>Delete</button>
            ),
        },
    ];

    return (
        <div className="headul">
            <div className="back-arrowul">
                <IoArrowBack size={40} onClick={() => handleBackButtonClick()} />
            </div>
            <div className="textul">All Users Are Here</div>
                <div className="dataul">
                    <DataGrid
                        rows={users}
                        columns={columns}
                        pageSize={10}
                        rowsPerPageOptions={[10, 25, 50]}
                        checkboxSelection
                        getRowId={(r)=>r._id}
                    />
                </div>
        </div>
    );
};

export default UserList;
