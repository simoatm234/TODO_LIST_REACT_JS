import { useEffect, useState } from 'react';
import axios from 'axios';

export default function UseEffect() {
  const [comp1, setComp1] = useState(0);
  const [comp2, setComp2] = useState(0);
  const [blog, setBlog] = useState([]);

  useEffect(() => {
    document.title = `comp1: ${comp1} | comp2: ${comp2}`;
  }, [comp1]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        setBlog(response.data);
      })
      .catch((error) => {
        console.error('Erreur lors du chargement des données :', error);
      });
  }, []);

  return (
    <>
      <h1>Le Hook useEffect</h1>
      <div>
        <h2>Compteur 1 : {comp1}</h2>
        <h2>Compteur 2 : {comp2}</h2>
      </div>
      <div>
        <button onClick={() => setComp1(comp1 + 1)}>Compteur 1</button>
        <button onClick={() => setComp2(comp2 + 1)}>Compteur 2</button>
      </div>

      <h3>Articles chargés :</h3>
      <ul>
        {blog.slice(0, 5).map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </>
  );
}
