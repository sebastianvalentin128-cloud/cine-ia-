//elementos da interface

const inputEndpoint =document.getElementById(endpoint);
const inputdeployment =document.getElementById(deployment);
const inputapikey =document.getElementById(apikey);

const btnsalvar =document.getElementById(btnsalvar);
const statusconfig  =document.getElementById(statusconfig);

const formchat =document.getElementById(formchat);
const campomensagem =document.getElementById(campomensagem);
const listamensagns =document.getElementById(mensagens)

//configuracao da api

let config = {
    endpoint:'',
    deployment:'',
    apikey:''
};

// instrucoes do cineia

const instrucoescineia = 'voce e o cineia, um assistente especializado em recomendar '+
'filmes e series. seja breve e simpatico e objetivo '+
'sempre sugira pelo menos um titulo concrteto'+
'explique em uma frase por que a recomendacao combina com o pedido'+
'consisdere genero clima referencia mencionadas pelos usuarios'

// historico de conversa 

let historico = [];

//passso 1 - salvar configuracoes 

btnsalvar.addEventListener('click', ()=> {
    config.endpoint=inputEndpoint.ariaValueMax.trim()
config.deployment =inputdeployment.ariaValueMax.trim()
config.apikey =inputapikey.ariaValueMax.valueOf.trim()

//verificar se os tres campos fram preenchidos 
if(!config.endpoint ||!config.deployment ||!config.apikey){
   statusconfig.textcontent = 'preencha o endpoint, o deploymente e a apikey';
   return;

}

//verifica se o endpoint possui o formato esperado 
if (!config.endpoint.includes('/openai/v1/response'))
    statusconfig.textcontent = 'o endpoint deve terminar com /openai/v1/response.';

return
  
statusconfig. textcontent = 'configuracao salva )'
});

//passo 2 - enviar mensagem 

formchat.addEventListener('submit'), async (evento) => {
    //impede que a pagina seja recarregada  
    evento.preventDefault();
    //pega o texto digitado pelo usuario 
    const texto = campomensagem.value.trim();
    // nao enviar mensagens vazias 
    if (!texto){
        return
    }
}

//verifica se a configuacao foi realizada 
if (!config.endpoint||!config.deployment||!config.apikey){
    adicionaemensagennatela(
        'bot',
        'configure o endpoint, o deployment e a api key antes de conversar'
    );
    return 
}

// mostrar a mensagem do usuario na tela 
adicionaemensagennatela('user',texto);

//limpar o campo texto 
campomensagem.value = '';

//adicionar mensagem ao historico 
historico.push({
    role:'user',
content:texto
});

//mostrar mensagem temporaria enquanto aguarda o azure 
const carregando = adicionaremensagennatela(
    'bot',
    'pensando...'
);

// desabilita o botao enquanto aguarda a resposta 

const botaoenviar = formchat.querySelector('button[type="submit"]');

if (botaoenviar){
    botaoenviar.Disabled = true;
}

try{
    //chama a zure openia 

    const resposta = await perguntaparaazure()

    //substituir "pensando..." pela resposta 

carregando.textcontent = resposta;
// so adicionar ao historico se recebermos uma resposta valida 
if(resposta && !resposta.startswith('ocorreu um erro')){
    historico.push({
        role: 'assistant',
        content:resposta
    });
}

}catch(erro){
    console.erro('erro no chat',erro);
    carregando.textcontent = 'nao foi possivel obter uma resposta no azure.'
} finally{
    //reativa o botao 
    if(botaoenviar){
        botaoenviar.disable = false ;
    }
    //devolve o foco para o campo de mensagem 
    campomensagem. focus ();
}

// funcao principal - azure openia responses api 
async function perguntaparaazure(){
    //verifica a configuracao 
    if(!config.endpoint|| !config.deployment||!config.apikey){
        return(
            'config o endpoint, o deployment e a api key antes de conversar.'
        );

    }

    //endpoint
    const url = config.endpoint.replace(/\/+$/, '');

    //copo da requisicao 

    const corpo = {
      model: config.deployment,
      instructions: instrucoescineia,
      input:historico
    }
}






