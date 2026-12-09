
import './App.css'
 function App (){
  return(

  <div className='container'>
     <header className='cabeçalho'>
     <h1>FINANÇAS FR</h1>
     <p>Controle suas assinaturas fixas e gastos variáveis da casa</p>
     </header>

  <section className="card-resumo">

      <div className='card'>
       <span>Total do Mês</span>
       <h2>R$0,00</h2>
      </div>

      <div className='card'>
       <span>Gastos fixos </span>
       <h2>R$0,00</h2>
      </div>

      <div className='card'>
       <span>Gastos variáveis</span> 
       <h2>R$0,00</h2>
      </div>
   </section>


  <section className='formulario-box'>
    <h3>Adicionar novos gastos</h3>

    <form className='formulario'>
      <span>Nome do serviço</span>
      <input type='text' placeholder='Ex: netflix ou conta de casa'></input>
      <span>Valor</span>
      <input type='number' placeholder='Valor(R$)'></input>

    <select>
      <option value='fixo'>Fixo (Assinatura)</option>
      <option value='variavel'>Variavel (casa)</option>
    </select>

    <select>
      <option value='casa'>casa/contas</option>
      <option value='mercado'>mercado</option>
      <option value='estudo'>estudo</option>
      <option value='streaming'>streaming</option>
      <option value='outros'>outros</option>
    </select>

    <span>Data do vencimento</span>
    <input type='number'  placeholder='vencimento'></input>

    <button type="submit">+ Adicionar</button>
    
    </form>

  </section>
       </div>
 )


 }
 export default App