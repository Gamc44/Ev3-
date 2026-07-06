import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import PostItForm from './components/PostItForm';
import PostItList from './components/PostItList';

function App() {
const [posts, setPosts] = useState([
  { id: 1, title: 'Subir las notas', description: 'Antes de fin de semestre', important: true },  
  { id: 2, title: 'Comprar Regalo', description: 'Buscar el fin de semana para que llegue', important: false },
  { id: 3, title: 'Regar las plantas', description: 'Día por medio', important: true },            
  { id: 4, title: 'Subir Material', description: 'Comprimir el subir los materiales', important: false },
  { id: 5, title: 'Renovar Tarjeta', description: 'Antes de fin de mes que se esta por recoger.', important: false },
  { id: 6, title: 'Ordenar 3er Piso', description: 'Meble de las cosas', important: false },
  { id: 7, title: 'Cambiar Aceite Auto', description: 'Preguntar a mi vieja donde lo llevó.', important: false },
  { id: 8, title: 'Ir al Aeropuerto', description: 'Primo Miércoles 15 hrs', important: true }  
]);

  const addPost = (newPost) => {
    setPosts([...posts, newPost]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div className="app-container">
      <Header />
      <div className="container-fluid main-content">
        <div className="row">
          <div className="col-12">
            <PostItForm onAddPost={addPost} />
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <PostItList posts={posts} onDeletePost={deletePost} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;