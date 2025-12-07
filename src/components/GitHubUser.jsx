import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';

  function GitHubUser({ username }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Exemplo de endpoint da API REST do GitHub para um usuário
        const url = `https://api.github.com/users/${username}`;
        
        // Fazer a requisição com Axios
        const response = await axios.get(url); 
        
        setUserData(response.data);
      } catch (err) {
        console.error("Erro ao buscar dados do GitHub:", err);
        setError('Não foi possível carregar os dados do usuário.');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [username]); // O array de dependências garante que a chamada ocorra se o 'username' mudar

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;
  if (!userData) return <div>Nenhum usuário encontrado.</div>;

  return (
    <section className='bg-zinc-800 flex flex-col items-center gap-8 py-[15%] text-blue-300'>
      <div className='flex items-center gap-20'>
        <h2 className='text-3xl font-bold'>{userData.name || userData.login}</h2>
        <img className='rounded-full' src={userData.avatar_url} alt={`${userData.login} avatar`} width="150" />
      </div>
      <div className='flex flex-col items-center gap-4'>
        <p>Biografia: {userData.bio || 'Sem biografia.'}</p>
        <p>Repositórios Públicos: {userData.public_repos}</p>
        <Link className='text-cyan-300 hover:underline' href={userData.html_url} target="_blank" rel="noopener noreferrer">
          Ver perfil no GitHub
        </Link>
      </div>
    </section>
  );
}

export default GitHubUser;
