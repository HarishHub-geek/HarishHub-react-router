import { useState, useEffect} from 'react'
import {useLoaderData } from 'react-router-dom'

function Github() {
     const data = useLoaderData();
    
    /* const [data,setData ] = useState([]);
    useEffect(() => {
        fetch('https://api.github.com/users/harishhub-geek')
        .then((response) => response.json())
        .then(data => {
            console.log(data);
            setData(data);
        })
    }, [])  */
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
        <h1>Github</h1>
        <h2>Name: {data.name}</h2>
        <h2>Bio: {data.bio}</h2>
        <h2>Github URL: {data.blog}</h2>
        <h2>Followers: {data.followers}</h2>
        <img src={data.avatar_url} width={300} alt="HarishKing" />
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/harishhub-geek')
    return response.json()
}