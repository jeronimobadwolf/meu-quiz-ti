const perguntas = [
    {
        pergunta: `Questão(1)  
        A ideia da Linked Data API (LD API) é fornecer uma forma fácil de acessar Dados Conectados via Web, permitindo que conjuntos de recursos sejam expostos como URIs, fáceis de consultar; podendo ser filtradas, paginadas, ordenadas, utilizando parâmetros de consulta bastante simples. A LD API suporta diversos formatos de resultados, incluindo JSON, XML, RDF/XML e Turtle.
            Disponível em: https://ceweb.br/guias/web-semantica/capitulo-5. Acesso em: 20 set. 2022. Adaptado.
        Assinale a alternativa que não representa os princípios e práticas recomendados de Linked Data. `,
        opcoes: [
            "(A) Quando alguém pesquisa uma URI,forneça informações úteis utilizando padrões",
            "(B) A utilização de URIs acaba atrapalhando o tráfego e o comportamento na web",
            "(C) Utilize URIs para nomear as coisas.",
            "(D) Utilize URIs HTTP para que as pessoas possam procurar estes nomes.",
            "(E) Inclua links para outros URIs, para que se possa descobrir e explorar mais coisas a respeito."
        ],
        correta: 1,
        explicacao: `Gabarito comentado

        A alternativa B é a correta, pois contraria os princípios da Linked Data. A Linked Data, conceito criado por Tim Berners-Lee, é um conjunto de práticas que visam estruturar dados na web. Os princípios da Linked Data são baseados em quatro conceitos:
        
        Utilize URIs para nomear as coisas.
        Utilize URIs HTTP para que as pessoas possam procurar por estes nomes.
        Quando alguém pesquisar uma URI, forneça informações úteis utilizando padrões (RDF, SPARQL).
        Inclua links para outros URIs, para que se possa descobrir e explorar mais coisas a respeito.
        Portanto, a afirmação de que a utilização de URIs atrapalha o tráfego e o compartilhamento de informações na web é incorreta, pois a Linked Data justamente utiliza URIs para facilitar o acesso e a organização de dados na web."
        `
    },
    {
        pergunta: `Questão (2)
        (PRODEB/2018) Existem diversas técnicas utilizadas para se obter um design responsivo de aplicações web e também diversos motivos
         para que se procure essa responsividade. Um dos pontos principais é que as pessoas já acessam a internet mais em dispositivos móveis do que em
          computadores desktops e notebooks. Sobre esse design responsivo e as aplicações móveis, assinale a alternativa correta.`,
        opcoes: ["(A) A técnica Mobile First é muito eficiente: começar projetando para mobile e depois projetar com melhoramento progressivo permite abranger todos os devices.",
        "(B) Uma das principais técnicas adotadas é o desenvolvimento de aplicações em grandes dispositivos, para então pensar nos menores. Do maior para o menor.",
        "(C) Projetar levando em conta Mobile Last requer uma revisão profunda e fundamental de um site e, mais importante, requer uma revisão mental.",
        "(D) Projetar usando Mobile Last requer um planejamento cuidadoso, tempo e execução séria e com disciplina.",
        "(E) De maneira geral, as pessoas que usam dispositivos móveis ficam com um olho no gato e outro no peixe, então pensar primeiro em um design para elas não é uma boa tática."],
        correta: 0,
        explicacao: ` Gabarito comentado
                A alternativa correta é a "A", que menciona a técnica Mobile First. Essa técnica é eficiente e amplamente utilizada no design responsivo de aplicações web.
                 Ela consiste em começar o projeto focando nos dispositivos móveis e, posteriormente, adaptá-lo para os desktops. 
                 Isso se deve ao fato de que o acesso à internet por meio de dispositivos móveis tem se tornado cada vez mais comum, 
                 superando o acesso por computadores desktops e notebooks. Portanto, ao projetar com o Mobile First, é possível garantir que a aplicação seja adequada para todos os
                  tipos de dispositivos, melhorando a experiência do usuário. `
    },
    {
        pergunta: `Questão (3)
        (VUNESP/2018) A possibilidade e a condição de alcance, percepção, entendimento e interação para a utilização, a participação e a contribuição, em igualdade de oportunidades, com segurança e autonomia, em sítios e serviços disponíveis na web, por qualquer indivíduo, independentemente de sua capacidade física, social ou intelectual, a qualquer momento, em qualquer local e em qualquer ambiente físico ou computacional e a partir de qualquer dispositivo de acesso.
                    (Adaptado de www.w3c.br) `,
        opcoes: [
            "(A) Usabilidade.",
            "(B) Universalidade.",
            "(C) Acessibilidade.",
            "(D) Sociabilidade.",
            "(E) Paridade."
        ],
        correta: 2,
        explicacao: `Gabarito comentado

        O enunciado descreve o conceito de acessibilidade, que se refere à capacidade de um produto, serviço ou ambiente ser acessível por todas as pessoas, 
        independentemente de suas limitações físicas, sociais ou intelectuais. Isso significa que essas pessoas devem ser capazes de perceber, entender, 
        navegar e interagir com a web, além de contribuir para ela. A acessibilidade é um princípio fundamental na concepção de qualquer sistema interativo, 
        garantindo que todos, independentemente de suas habilidades, possam usar o sistema de forma eficaz. 
        Uma analogia comum é feita com os dispositivos de Internet das Coisas (IoT), que também têm a acessibilidade como um de seus princípios fundamentais.`
    },
    {
        pergunta: `Questão (4)
        (FURB/2022) "São um conjunto de dados-atributos, devidamente estruturados e codificados, com base em padrões internacionais, para representar informações 
        de um recurso informacional em meio digital ou não digital, contendo uma série de características e objetivos" (FELIPE, 2012). 
        Marque a alternativa que condiz com o enunciado acima:`,
        opcoes: [
            "(A) Bibliotecas digitais.",
            "(B) Ficha catalográfica.",
            "(C) Metadados.",
            "(D) Indexação por periódico.",
            "(E) Dados catalográficos."
        ],
        correta: 2,
        explicacao: ` Gabarito comentado

        O enunciado descreve o conceito de metadados, que são um conjunto de dados-atributos estruturados e codificados para representar informações de um 
        recurso informacional, seja ele digital ou não. Os metadados são fundamentais na era digital, pois permitem a organização, 
        classificação e recuperação eficiente de informações. Eles são amplamente utilizados em diversas áreas, como na publicação de artigos científicos, onde 
        facilitam a indexação dos artigos e consequentemente, as consultas e pesquisas posteriores. Portanto, a alternativa correta é a 'C', que se refere aos metadados.`
    },
    {
        pergunta: `Questão (5)
         A radiação eletromagnética consiste em ondas do campo eletromagnético, que se propagam pelo espaço e carregam energia eletromagnética radiante. 
        A luz visível que vem de uma lâmpada em sua casa e as ondas de rádio que vêm de uma estação de rádio são dois tipos de radiação eletromagnética.
        É um exemplo de onda eletromagnética utilizada em redes não guiadas:`,
        opcoes: ["(A) Fibra ótica","(B) Cabo coaxial","(C) Cabo de par trançado","(D) Cabo USBT","(E) Micro-ondas"],
        correta: 4,
        explicacao: ` Gabarito comentado

        As redes não guiadas não utilizam um meio físico para "guiar" a propagação dos sinais. Em vez disso, elas utilizam o ar para espalhar o sinal na forma de
         sinais eletromagnéticos. Nesse contexto, a alternativa correta é a micro-ondas, pois é um tipo de onda eletromagnética que se propaga pelo ar, sendo 
         amplamente utilizada em redes sem fio, ou seja, redes não guiadas. As outras alternativas apresentadas, como fibra ótica, cabo coaxial, cabo de par trançado e 
         cabo USB, são exemplos de meios guiados, pois necessitam de um meio físico para a transmissão de dados.`
    },
    {
        pergunta: `Questão (6)
        Um sistema de comunicação é um conjunto de entidades (ou partes) coordenadas, que concorrem para a realização de um determinado objetivo que, usualmente, dá nome ao sistema.
        Qual é o termo relacionado à definição: "Conjunto de módulos processadores interligados por um sistema de comunicação capazes de trocar informações e compartilhar recursos"?`,
        opcoes: [
            "(A) Unidade de processamento",
            "(B) Redes de Computadores)",
            "(C) Fluxo de Dados",
            "(D) Redes Isoladas",
            "(E) Elementos desconexos."
        ],
        correta: 1,
        explicacao: `Gabarito comentado
        A definição "Conjunto de módulos processadores interligados por um sistema de comunicação capazes de trocar informações e compartilhar recursos" se refere ao 
        conceito de Redes de Computadores. Uma rede de computadores é um conjunto de sistemas computacionais interconectados que permitem a troca de informações e o 
        compartilhamento de recursos. É importante ressaltar que a Internet é um tipo de rede de computadores, mas não são sinônimos. A Internet é uma rede global de 
        computadores, enquanto as redes de computadores podem ser de diferentes tipos e tamanhos, incluindo redes locais (LANs), redes metropolitanas (MANs) e redes de 
        longa distância (WANs)`
    },
    {
        pergunta: `Questão (7)
        No que se refere aos modelos de arquitetura de rede, o padrão cliente-servidor é um dos mais utilizados para a organização de 
        serviços e dados. Sobre o funcionamento desse modelo, assinale a alternativa correta:`,
        opcoes: [
            "(A) Os dados ficam centralizados e armazenados em computadores robustos e de alta capacidade, conhecidos como servidores.",
            "(B) O cliente é a máquina responsável por processar todas as requisições da rede e enviar as respostas aos servidores.",
            "(C) Cada computador da rede possui o mesmo nível de hierarquia, não havendo uma máquina central para o armazenamento de dados.",
            "(D) Nesse modelo, os servidores são máquinas simples e com pouco poder de processamento, servindo apenas como pontos de conexão.",
            "(E) A principal característica desse modelo é que os dados devem ser obrigatoriamente armazenados nas máquinas dos usuários finais (clientes)."
        ],
        correta: 0,
        explicacao: ` Gabarito comentado
        No modelo de rede cliente-servidor, os dados são armazenados em computadores robustos e poderosos, conhecidos como servidores. Esses servidores são 
        responsáveis por receber as requisições, processá-las e enviar as respostas. Portanto, a alternativa A está correta, pois afirma que os dados são 
        armazenados em servidores. As demais alternativas apresentam informações incorretas ou irrelevantes sobre o modelo de rede cliente-servidor.`
    },
    {
        pergunta: `Questão (8)
        No modelo de arquitetura de rede onde o processamento é dividido entre um fornecedor de recursos ou serviços e um solicitante desses serviços, 
        como é chamado esse padrão de interação?`,
        opcoes: [
            "(A) Pipeline.",
            "(B) Peer-to-peer",
            "(C) Cliente-Servidor",
            "(D) MVC (Model-View-Controller)",
            "(E) Computação em Nuvem"
        ],
        correta: 2,
        explicacao: `Gabarito comentado
        Típico exemplo de arquitetura cliente-servidor. O processo de comunicação no ambiente web é conhecido como solicitação (request) e resposta (response).`
    },   
    {
        pergunta: `Questão (9)
        Diferente do modelo cliente-servidor, onde existe uma hierarquia clara e máquinas dedicadas a fornecer serviços, o modelo Peer-to-Peer (P2P) ou 
        "Ponto a Ponto" adota uma abordagem descentralizada. Sobre o modelo P2P, assinale a alternativa correta:
        `,
        opcoes: [
            "(A) Assim como no modelo cliente-servidor, os arquivos devem ser obrigatoriamente armazenados em um servidor central robusto.",
            "(B) As máquinas dos usuários (clientes) não possuem capacidade de processamento, servindo apenas para exibir o que o servidor envia.",
            "(C) Cada dispositivo na rede (nó) pode atuar simultaneamente como cliente e como servidor, compartilhando seus próprios recursos com os outros.",
            "(D) É um modelo que exige obrigatoriamente a presença de um administrador de rede centralizado para autorizar cada troca de dados.",
            "(E) O modelo P2P é utilizado exclusivamente para navegação em sites da Web, enquanto o cliente-servidor é usado apenas para baixar arquivos."
        ],
        correta: 2,
        explicacao: `Gabarito Comentado
        Por que a C está correta? No modelo P2P, não há um "chefe" central (servidor). Todos os computadores na rede são iguais (pares) e podem tanto pedir dados 
        quanto enviar dados para outros computadores ao mesmo tempo.`
    },
    {
        pergunta: `Questão (10)
        Na literatura, as redes de computadores podem ser classificadas de várias formas, sempre com base em fundamentos confiáveis e validados.
        Na literatura formal, são elementos para a classificação de redes de computadores:
        I. Critérios relativos/subjetivos.
        II. Meio de transmissão.
        III. Arquitetura de Rede.
        IV. Arquitetura de Computadores.
        Marque a alternativa que possui todos os elementos corretos:`,
        opcoes: [
            "(A) I, II, III, IV.",
            "(B) I, II, III.",
            "(C)  II, III, IV.",
            "(D) II, III.",
            "(E)  III, IV."
        ],
        correta: 3,
        explicacao: `Por que estão corretos?
        II. Meio de transmissão: É um dos critérios mais básicos. Classificamos a rede conforme o que transporta os dados:
        Guiados: Cabos de par trançado, fibra óptica ou cabos coaxiais.
        Não guiados: Ondas de rádio (Wi-Fi), infravermelho ou satélite.
        III. Arquitetura de Rede: Refere-se à estrutura e organização da rede. É aqui que entram os modelos que estávamos discutindo:
        Cliente-Servidor.
        Peer-to-Peer (P2P).
        Também pode envolver a topologia (estrela, barramento, anel).`
    },
    {
        pergunta: `Questão (11)
         HTML é uma linguagem de marcação que faz uso de tags para estruturar o seu conteúdo. Em uma página HTML, para que é utilizada a tag abaixo?
          <a></a>`,
        opcoes: [
            "(A) Inserção de imagem.",
            "(B) Inserção de link.",
            "(C) Definição de parágrafo.",
            "(D) Definição de título.",
            "(E) Definição de tabela."
        ],
        correta: 1,
        explicacao: `EA alternativa marcada (B) está correta. A tag <a> vem do termo "anchor" (âncora) e é fundamental para criar hiperlinks que conectam uma página a 
        outra. Para funcionar, ela geralmente precisa do atributo href, assim:
        <a href="https://exemplo.com">Clique aqui</a>.`
    },
    {
        pergunta: `Questão (12)
        O HyperText Markup Language (HTML) é usado para estruturar páginas web. A respeito de HTML, marque V para as afirmativas verdadeiras e F para as falsas.
            ( ) É uma linguagem de programação.
            ( ) Substitui o uso de código JavaScript.
            ( ) Utiliza tags para delimitar conteúdo.
            ( ) Possui diferentes níveis de título.
                Assinale a sequência correta.`,
        opcoes: [
            "(A) V F F F",
            "(B) F V V F",
            "(C) V V F V",
            "(D) F F V V",
            "(E) F F F F"
        ],
        correta: 3,
        explicacao: `Falso: O HTML é uma linguagem de marcação, não de programação (pois não possui lógica, loops ou variáveis como o Python ou C++).
        Falso: O HTML não substitui o JavaScript; eles trabalham juntos (HTML para estrutura e JS para comportamento/interatividade).
        Verdadeiro: O HTML funciona essencialmente através de tags (como <div>, <p>, etc.) para organizar o conteúdo.
        Verdadeiro: Existem seis níveis de títulos fundamentais, do <h1> ao <h6>.`
    },
    {
        pergunta: `Questão (13)
        HyperText Markup Language (HTML) é uma linguagem que nos permite criar conteúdo na web que pode ser renderizado por navegadores como o Google Chrome, Microsoft Edge e o Safari. A respeito dessa linguagem, analise as afirmativas abaixo e marque a alternativa correta.
        I. Documentos HTML são formados por marcadores (tags) que são delimitados pelos caracteres "<" e ">". Além dos marcadores, temos nos documentos HTML os elementos. Eles são formados pelos marcadores que podem possuir atributos, valores e elementos filhos.
        II. Os marcadores em HTML são case sensitive.
        III. Em sua versão 5, o HTML trouxe uma série de novos marcadores para elementos. São exemplos destes novos marcadores: <time>, <summary>, <header> e <footer>.`,
        opcoes: [
            "(A) Apenas as afirmativas I e III estão corretas.",
            "(B) Apenas a afirmativa I está correta",
            "(C) Apenas a afirmativa III está correta.",
            "(D) Apenas as afirmativas II e III estão corretas.",
            "(E) Apenas a afirmativa II está correta."
        ],
        correta: 0,
        explicacao: `I (Verdadeira): Define corretamente a estrutura básica de tags e elementos.
        II (Falsa): O HTML não é case sensitive. Isso significa que o navegador interpreta <body>, <BODY> ou <Body> da mesma maneira (embora o padrão recomendado pelo W3C seja usar letras minúsculas).
        III (Verdadeira): Essas são as famosas tags semânticas introduzidas no HTML5 para melhorar a acessibilidade e o SEO.
        Você gostaria de ver mais exemplos de tags semânticas do HTML5 ou precisa de ajuda com outra questão?`
    },
    {
        pergunta: `Questão (14)
        Observe o código HTML e JavaScript a seguir:
        <!DOCTYPE html>
        <html>
        <body>
            <p id="Tejota"></p>
            <script>
                const tjProcesso = {ID: "2022.1", envolvidos: ["João", "Maria"]};
                document.getElementById("Tejota").innerHTML = tjProcesso.envolvidos[0];
            </script>
            </body>
            </html
            Após a execução do código, o resultado exibido será:`,
        opcoes: [
            "(A) Maria",
            "(B) João",
            "(C) 2022.1",
            "(D) Tejota",
            "(E) tjProcesso"
        ],
        correta: 1,
        explicacao: `A alternativa marcada (B) está correta por causa da lógica de arrays (listas) no JavaScript:
        O objeto tjProcesso possui uma propriedade chamada envolvidos, que é um array: ["João", "Maria"].
        Em JavaScript, a contagem de índices em um array começa sempre em 0.
        Índice [0] corresponde a "João".
        Índice [1] corresponderia a "Maria".
        O comando tjProcesso.envolvidos[0] acessa o primeiro valor da lista e o exibe no navegador através do innerHTML.`
    },
    {
        pergunta: `Questão (15)
        Com relação às Ferramentas de desenvolvimento Web: CSS, assinale a alternativa que completa a sentença: "A Cascading Style Sheets (CSS) é 
        uma linguagem de folha de estilo criada para ...":`,
        opcoes: [
            "(A) Separar a forma e o conteúdo em arquivos distintos de maneira a reduzir o tempo de carregamento de uma página web.",
            "(B) Descrever a apresentação de arquivos no formato HTML, utilizando definições de exibição dos elementos deste arquivo.",
            "(C) Permitir elaborar e executar, a partir do código HTML, funções matemáticas complexas.",
            "(D) Simplificar a diagramação em HTML com elementos definidos em estruturas hierárquicas.",
            "(E) Programação de alto nível em roteadores e switches."
        ],
        correta: 1,
        explicacao: `O CSS (Folhas de Estilo em Cascata) foi desenvolvido especificamente para cuidar da camada de apresentação de um site. Enquanto o HTML define a estrutura (o que é um título, o que é um parágrafo), o CSS define como esses elementos devem aparecer para o usuário (cores, fontes, espaçamentos e layouts).
        Diferença importante: A alternativa A menciona a separação de forma e conteúdo, o que é uma prática comum e um benefício do CSS, mas a definição técnica fundamental da linguagem é a descrição da apresentação dos elementos HTML, como afirma a B.`
    },
    {
        pergunta: `Questão (16)
        A CSS permite alterar o comportamento padrão dos elementos HTML. Nesse sentido, a propriedade responsável por alterar a posição dos elementos é:`,
        opcoes: [
            "(A) Display",
            "(B) Padding",
            "(C)  Border",
            "(D) Position",
            "(E) Line-height"
        ],
        correta: 3,
        explicacao: `A alternativa marcada (D) está correta. A propriedade position é a ferramenta fundamental do CSS para controlar o lugar exato onde um elemento aparece na tela.
        Aqui está o que cada uma das outras opções faz, para você não confundir:
        Display: Define o comportamento de exibição (se o elemento ocupa a linha toda como um block ou apenas o espaço do conteúdo como um inline).
        Padding: Controla o espaçamento interno (entre o conteúdo e a borda).
        Border: Define a borda (contorno) do elemento.
        Line-height: Define a altura da linha de texto (o espaçamento entre linhas).
        A propriedade position funciona em conjunto com os valores top, bottom, left e right para mover o elemento.`
    },
    {
        pergunta: `Questão (17)
        No CSS, o seletor que localiza um elemento pelo seu atributo "id" é:`,
        opcoes: [
            "(A) .id",
            "(B) *id",
            "(C) :id",
            "(D) ~id",
            "(E) #id"
        ],
        correta: 4,
        explicacao: `A alternativa marcada (E) está correta. No CSS, utilizamos símbolos específicos para indicar ao navegador qual tipo de elemento queremos estilizar:
        # (Sustenido/Hashtag): É usado para selecionar um elemento único através do seu ID (ex: <div id="menu"> vira #menu no CSS).
        . (Ponto): É usado para selecionar elementos através de uma classe (ex: <p class="texto"> vira .texto no CSS). Classes podem ser usadas em vários elementos ao mesmo tempo, enquanto o ID deve ser único na página.
        * (Asterisco): É o seletor universal, que seleciona todos os elementos da página de uma vez.
        : (Dois pontos): Inicia uma pseudo-classe, como o :hover (quando o mouse passa por cima).`
    },    {
        pergunta: `Questão (18)
        Em um programa elaborado em JavaScript, incluiu-se a seguinte estrutura condicional, na qual X e Y representam comandos removidos:
        switch (semaforo){
            case "verde":
              alert("siga")
              X
            case "amarelo":
              alert("atencao")
              X
            }
            case "vermelho":
              alert("pare")
              X
            Y:
              alert("cor invalida")
          }
          Os comandos X e Y que devem ser colocados para que a estrutura condicional seja executada adequadamente são, respectivamente,`,
        opcoes: [
            "(A) break e default.",
            "(B) break e end.",
            "(C) end e close.",
            "(D) stop e close.",
            "(E) stop e default."
        ],
        correta: 0,
        explicacao: `A alternativa marcada (A) está correta. Veja a função de cada comando no JavaScript:
        X (break): Este comando é essencial dentro de cada case. Ele serve para "quebrar" a execução e sair do bloco switch assim que uma condição for atendida. Se você não colocar o break, o código continuará executando os próximos casos mesmo que eles não sejam verdadeiros (comportamento conhecido como fall-through).
        Y (default): Funciona como um "caso padrão". Ele é executado se o valor da variável (no caso, semaforo) não coincidir com nenhum dos valores listados nos case anteriores.`
    },    {
        pergunta: `Questão (19)
        (FGV/2022) Analise o código JavaScript a seguir:
        const cidades = ["Natal", "Manaus", "Recife", "Brasília"];
            cidades.reverse();

        alert (cidades);`,  
        opcoes: [
            "(A) Brasília,Manaus,Natal,Recife",
            "(B) Brasília,Natal,Manaus,Recife",
            "(C) Brasília,Recife,Manaus,Natal",
            "(D) Manaus,Recife,Brasília,Natal",
            "(E) Recife,Natal,Manaus,Brasília"
        ],
        correta: 2,
        explicacao: `A alternativa marcada (C) está correta. Veja como o JavaScript processou essa lista:
        Array Original: ["Natal", "Manaus", "Recife", "Brasília"]
        Método .reverse(): Este comando inverte completamente a ordem dos elementos dentro do array. O que estava no fim vai para o começo, e vice-versa.
        Resultado da inversão: ["Brasília", "Recife", "Manaus", "Natal"]
        Função alert(): Quando passamos um array para um alert, o JavaScript automaticamente o converte em uma string, separando os itens por vírgulas.
        `
    },
    {
        pergunta: `Questão(20)
        A linguagem de programação JavaScript permite executar códigos com lógica matemática em navegadores. Selecione a alternativa que mostra a 
        saída do seguinte código JavaScript.
        function faz (n) {
            s = n.toString();
            variavel = 0;
            for (c of s) {
              d = parseInt(c);
              variavel += d;
            }
            return variavel;
          }
          
          resultado = faz(123123);
          console.log("Resultado: ", resultado);
          `,
        opcoes: [
            "(A) Resultado: 123123",
            "(B)Resultado: 123",
            "(C) Resultado: 11",
            "(D)  Resultado: 12",
            "(E) Resultado: 13"
        ],
        correta: 3,
        explicacao: `A alternativa marcada (D) está correta. Vamos "testar" o código passo a passo para entender por que o resultado é 12:
        Entrada: A função faz recebe o número 123123.
        Conversão: n.toString() transforma o número na string "123123".
        O Loop (for...of): O código percorre cada caractere (cada dígito) dessa string individualmente.
        A Soma: Dentro do loop, parseInt(c) transforma o caractere de volta em número e o adiciona à variável variavel (que começou em zero).
        1.1+2+3+1+2+3= 12
        Retorno: A função retorna a soma total dos dígitos, que é 12.
        Basicamente, essa função foi criada para somar todos os algarismos de qualquer número que você passar para ela!`
    }
];

let indiceAtual = 0;
let acertos = 0;

function carregarPergunta() {
    const item = perguntas[indiceAtual];
    document.getElementById("pergunta").innerText = item.pergunta;
    document.getElementById("caixa-feedback").classList.add("escondido");
    
    const containerOpcoes = document.getElementById("opcoes");
    containerOpcoes.innerHTML = ""; // Limpa opções anteriores

    item.opcoes.forEach((opcao, i) => {
        const botao = document.createElement("button");
        botao.innerText = opcao;
        botao.onclick = () => responder(i);
        containerOpcoes.appendChild(botao);
    });
}

function responder(escolha) {
    const item = perguntas[indiceAtual];
    const botoes = document.querySelectorAll("#opcoes button");
    const msg = document.getElementById("msg-resultado");
    const explicacao = document.getElementById("texto-explicacao");

    // Desativa os botões para não clicar mais de uma vez
    botoes.forEach(b => b.disabled = true);

    if (escolha === item.correta) {
        acertos++;
        msg.innerText = "✅ Resposta Correta!";
        msg.style.color = "green";
    } else {
        msg.innerText = "❌ Você errou!";
        msg.style.color = "red";
    }

    explicacao.innerText = item.explicacao;
    document.getElementById("caixa-feedback").classList.remove("escondido");
}

function proximaPergunta() {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        carregarPergunta();
    } else {
        finalizarJogo();
    }
}

function finalizarJogo() {
    document.getElementById("tela-jogo").classList.add("escondido");
    const telaFinal = document.getElementById("tela-final");
    telaFinal.classList.remove("escondido");
    document.getElementById("placar-final").innerText = `Você acertou ${acertos} de ${perguntas.length} questões.`;
}

function reiniciar() {
    indiceAtual = 0;
    acertos = 0;
    document.getElementById("tela-final").classList.add("escondido");
    document.getElementById("tela-jogo").classList.remove("escondido");
    carregarPergunta();
}

// Inicia o quiz ao abrir a página
carregarPergunta();
