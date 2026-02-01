import React from 'react'
import { AiFillDelete } from "react-icons/ai";
import { FaEdit } from "react-icons/fa";
import EditTutorial from './EditTutorial';
import { useState } from 'react';

const TutorialList = ({ tutorials, deleteTutorial, updateTutorial }) => {

    const [edit, setEdit] = useState(null);



    return (
        <div className='container mt-4'>
            <div className='table-responsive'>
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th scope="colSpan">#id</th>
                            <th scope="colSpan">Title</th>
                            <th scope="colSpan">Description</th>
                            <th scope="colSpan" >Edit</th>
                        </tr>
                    </thead>
                    <tbody>

                        {tutorials.map((tut) => (

                            <tr key={tut.id}>
                                <th scope="row">{tut.id}</th>
                                <td>{tut.title}</td>
                                <td>{tut.description}</td>
                                <td>
                                    <AiFillDelete
                                        type='button'
                                        size={22}
                                        className='text-danger cursor-pointer'
                                        onClick={() => (deleteTutorial(tut.id))}
                                    />
                                    <FaEdit
                                        type='button'
                                        size={20}
                                        className='text-success cursor-pointer me-2'
                                        data-bs-toggle="modal"
                                        data-bs-target="#editModal"
                                        onClick={()=>(setEdit(tut))}
                                    />
                                </td>
                            </tr>


                        ))}



                    </tbody>
                </table>

                <EditTutorial edit = {edit} setEdit = {setEdit} updateTutorial={updateTutorial} />

                


            </div>
        </div>
    )
}

export default TutorialList