import './App.css';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

const DADOS_QUIZ = [
  { id: 1, imagem: "farcry.jpg", nome: "Far Cry 4", ano: "14", personagem: "Ajay", morre: "nao", produtora: "Ubisoft" },
  { id: 2, imagem: "rdr.jpg", nome: "Red Dead Redemption 2", ano: "18", personagem: "Arthur", morre: "sim", produtora: "Rockstar Games" },
  { id: 3, imagem: "thelast.jpg", nome: "The Last of Us", ano: "13", personagem: "Joel", morre: "nao", produtora: "Naughty Dog" },
  { id: 4, imagem: "thewitcher.jpg", nome: "The Witcher 3", ano: "15", personagem: "Geralt", morre: "nao", produtora: "CD Projekt Red" },
  { id: 5, imagem: "uncharted.jpg", nome: "Uncharted 4", ano: "16", personagem: "Nathan", morre: "nao", produtora: "Naughty Dog" }
];

function App() {
  const { register, handleSubmit, reset, setFocus } = useForm();

  const [jogoAtual, setJogoAtual] = useState(null);
  const [inicia, setInicia] = useState(false);


  const [imagemResultado, setImagemResultado] = useState(""); 
  const [mensagemFinal, setMensagemFinal] = useState(null);

  function sortearJogo() {
    const indice = Math.floor(Math.random() * DADOS_QUIZ.length);
    setJogoAtual(DADOS_QUIZ[indice]);
  }

  function iniciarQuiz() {
    sortearJogo();
    setInicia(true);
    setFocus("quem");
  }

  function verificarRespostas(data) {
    if (!jogoAtual) return;

    let acertos = 0;
    const gabarito = [];

    if (data.quem.toLowerCase() === jogoAtual.nome.toLowerCase()) {
      acertos++;
      gabarito.push(`✅ Nome do jogo: ${jogoAtual.nome}`);
    } else {
      gabarito.push(`❌ Nome do jogo (Correto: ${jogoAtual.nome})`);
    }
    if (data.ano === jogoAtual.ano) { acertos++; }
    if (data.persona.toLowerCase() === jogoAtual.personagem.toLowerCase()) { acertos++; }
    if (data.morre === jogoAtual.morre) { acertos++; }
    if (data.prod === jogoAtual.produtora) { acertos++; }

    const porcentagem = (acertos / 5) * 100;

    if (acertos >= 4) {
      setImagemResultado("certo.png");
      setMensagemFinal(
        <div className='ok'>
          <h2>Parabéns! Você mandou bem!</h2>
          <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeGt4a2d3cGt0bTNzdG5naDFrMXByY2o5NDBkYzZ5a2N0bGtsa29jMiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/K72cKlnwNPUHvXxoNt/giphy.gif" className='gif' alt="" />
          <h3>Seu aproveitamento foi de {porcentagem}%.</h3>
        </div>
      );
    } else {
      setImagemResultado("errado.png");
      setMensagemFinal(
        <div className='negado'>
          <h2>Quase lá! Tente o próximo!</h2>
          <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTZ5b2oxdHpzc3FkeGNxamxnNjU4Zm5oZnVnYTVjZDhlOGtid2t4aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/S5PQTn0wQZdMTLGZHq/giphy.gif" className='gif' alt="" />
          <h3>Seu aproveitamento foi de {porcentagem}%.</h3>
          <p>O jogo era: <strong>{jogoAtual.nome}</strong>, de <strong>20{jogoAtual.ano}</strong>.</p>
        </div>
      );
    }
  }

  function proximoJogo() {
    setMensagemFinal(null);
    setImagemResultado("");
    reset(); 
    sortearJogo(); 
    setFocus("quem");
  }

  useEffect(() => {
    setFocus("quem");
  }, [setFocus]);

  return (
    <>
      <h1>Quiz Games</h1>

      {!inicia ? (
        <button onClick={iniciarQuiz} className="botao-iniciar">Iniciar Quiz</button>
      ) : (
        <div className='quiz-container'>
          {jogoAtual && <img src={`/${jogoAtual.imagem}`} alt="Capa do Jogo" className="game-image" />}

          {!imagemResultado &&
            <form className='conteudo' onSubmit={handleSubmit(verificarRespostas)}>

              <div className='campo'>
                <label htmlFor="quem">Que jogo é esse?</label>
                <input type="text" id="quem" placeholder='Digite aqui' {...register("quem")} required />
              </div>
              <div className='campo'>
                <label htmlFor="ano">Ano de Lançamento</label>
                <select id='ano' {...register("ano")} required>
                  <option value="">--Selecione</option>
                  <option value="13">2013</option>
                  <option value="14">2014</option>
                  <option value="15">2015</option>
                  <option value="16">2016</option>
                  <option value="18">2018</option>
                </select>
              </div>
              <div className='campo'>
                <label htmlFor="persona">Qual o nome do personagem principal?</label>
                <input type="text" id="persona" placeholder='Digite aqui' {...register("persona")} required />
              </div>
              <div className='campo'>
                <label>O personagem principal morre no final?</label>
                <div className='radio-group'>
                  <input type="radio" id="morreSim" value="sim" {...register("morre", { required: true })} />
                  <label htmlFor="morreSim">Sim</label>
                  <input type="radio" id="morreNao" value="nao" {...register("morre", { required: true })} />
                  <label htmlFor="morreNao">Não</label>
                </div>
              </div>
              <div className='campo'>
                <label htmlFor="prod">Qual nome da produtora que fez o jogo?</label>
                <select id='prod' {...register("prod")} required>
                  <option value="">--Selecione</option>
                  <option value="Rockstar Games">Rockstar Games</option>
                  <option value="CD Projekt Red">CD Projekt Red</option>
                  <option value="Naughty Dog">Naughty Dog</option>
                  <option value="Ubisoft">Ubisoft</option>
                </select>
              </div>
              <button type="submit">Verificar Respostas</button>
            </form>
          }

          {imagemResultado &&
            <div className='container-resposta'>
              {mensagemFinal}
              <button type="button" onClick={proximoJogo} className="btn-proximo">
                Próximo Jogo
              </button>
            </div>
          }
        </div>
      )}
    </>
  );
}

export default App;