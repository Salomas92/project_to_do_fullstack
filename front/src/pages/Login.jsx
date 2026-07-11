import personLogin from '../assets/pessoa-login.png'
export const Login = () => {
  return(
    <main className=' flex justify-center items-center gap-72'>
      <figure className=' w-md'>
        <img src={personLogin} alt="figura de uma pessoa" />
      </figure>

      <div>
        <form className=' flex flex-col ' action="">
          <div>
            <h1>To-Do</h1>
          </div>
          <h2>Acessar</h2>

          <label htmlFor="">
            Email
            <input type="email" name="" id="" placeholder='Digite seu email'/>
          </label>
          <label htmlFor="">
            Senha
            <input type="password" name="" id="" placeholder='Digite sua senha'/>
          </label>

          <button type="submit">Acessar</button>
          <div>
            <p>Não tem uma conta ? Crie uma agora mesmo</p>
          </div>
        </form>
      </div>
    </main> 
  )
}