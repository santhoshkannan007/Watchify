import React, { useEffect, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import axios from "axios";
import './movieList.css'
import { DataGrid } from '@mui/x-data-grid';
import { useNavigate } from "react-router-dom";

const MovieList = () => {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate()

    const handleBackButtonClick = () => {
        navigate("/dashboard")
      };

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await axios.get("http://localhost:8888/movies");
                setMovies(response.data);
            } catch (error) {
                console.error("Error fetching movies:", error);
            }
        };

        fetchMovies();
    }, []);

    const handleEdit = (movieId) => {
        // Implement your edit logic here
        navigate("/newMovie")
        console.log(`Editing movie with ID: ${movieId}`);
    };

    const handleDelete = async (movieId) => {
        try {
            await axios.delete(`http://localhost:8888/movies/${movieId}`);
            // After successful deletion, update the state to reflect the changes
            setMovies((prevMovies) => prevMovies.filter((movie) => movie._id !== movieId));
        } catch (error) {
            console.error("Error deleting movie:", error);
        }
    };

    const columns = [
        { field: "_id", headerName: "ID", width: 90 },
        { field: 'title', headerName: 'Title', flex: 1 },
        { field: 'img', headerName: 'Image', flex: 1 },
        { field: 'imgName', headerName: 'Image Name', flex: 1 },
        { field: 'trailer', headerName: 'Trailer', flex: 1 },
        { field: 'video', headerName: 'Video', flex: 1 },
        { field: 'genre', headerName: 'Genre', flex: 1 },
        {
            field: 'edit',
            headerName: 'Edit',
            sortable: false,
            width: 90,
            renderCell: (params) => (
              <button onClick={() => handleEdit(params.row._id)} >Edit</button>
            ),
          },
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
        <div className="headMv">
            <div className="back-arrowMv">
                <IoArrowBack size={40} onClick={() => handleBackButtonClick()} />
            </div>
            <div className="textMv">All Movies Are Here</div>
                    <div className="dataMv">
                        <DataGrid
                            rows={movies}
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

export default MovieList;
