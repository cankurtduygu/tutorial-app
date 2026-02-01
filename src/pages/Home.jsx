import React, { useEffect, useState } from 'react'
import TutorialList from '../components/TutorialList'
import axios from 'axios';
import AddTutorial from '../components/AddTutorial';

const Home = () => {

    const [tutorials, setTutorials] = useState([])

    const url = "https://tutorial-api.fullstack.clarusway.com/tutorials/";

//! GET TUTORIAL LIST FROM API AND DISPLAY USING TUTORIALLIST COMPONENT
    const getTutorials = async () => {
        
        const response = await axios.get(url);

        setTutorials(response.data)  
    };

    useEffect(() => {
        getTutorials(); 
    }, []);

//! DELETE TUTORIAL
    const deleteTutorial = async (id) => {

        await axios.delete(`${url}${id}/`)

        getTutorials();
    }

//! POST TUTORIAL

    const postTutorial = async (newTutorial) => {

        await axios.post(url, newTutorial)

        getTutorials();
    }

//! UPDATE TUTORIAL

    const updateTutorial = async (editItem) => {

        await axios.put(`${url}${editItem.id}/`, editItem)
        
        getTutorials();
    }

    

  return (
    <div>
    <AddTutorial postTutorial = {postTutorial} />
    <TutorialList tutorials = {tutorials} deleteTutorial={deleteTutorial}  updateTutorial={updateTutorial}/>

    </div>
  )
}

export default Home