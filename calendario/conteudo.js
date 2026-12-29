/* Datas de 2027. Cada linha: [fim AAAA-MM-DD, dias seguidos, período, nome, o que pedir, 1 = depende de ponto facultativo] */
const EMENDAS={
 zero:[["2027-01-03",3,"1 a 3 de janeiro","Ano-Novo","Cai na sexta"],["2027-02-09",4,"6 a 9 de fevereiro","Carnaval","Segunda e terça: confirme a folga",1],["2027-03-28",3,"26 a 28 de março","Sexta-Feira Santa e Páscoa","Cai na sexta"],["2027-11-15",3,"13 a 15 de novembro","Proclamação da República","Cai na segunda"]],
 um:[["2027-05-30",4,"27 a 30 de maio","Corpus Christi","Peça a sexta, 28/5. Confirme a quinta",1],["2027-09-07",4,"4 a 7 de setembro","Independência","Peça a segunda, 6/9"],["2027-10-12",4,"9 a 12 de outubro","Nossa Senhora Aparecida","Peça a segunda, 11/10"],["2027-11-02",4,"30 de outubro a 2 de novembro","Finados","Peça a segunda, 1º/11"]],
 semana:[["2027-02-14",9,"6 a 14 de fevereiro","Carnaval","Peça 3 dias: 10, 11 e 12/2. Confirme 8 e 9",1],["2027-03-28",9,"20 a 28 de março","Páscoa","Peça 4 dias: 22 a 25/3"],["2027-04-25",9,"17 a 25 de abril","Tiradentes","Peça 4 dias: 19, 20, 22 e 23/4"],["2027-05-30",9,"22 a 30 de maio","Corpus Christi","Peça 4 dias: 24, 25, 26 e 28/5. Confirme 27",1],["2027-09-12",9,"4 a 12 de setembro","Independência","Peça 4 dias: 6, 8, 9 e 10/9"],["2027-10-17",9,"9 a 17 de outubro","Nossa Senhora Aparecida","Peça 4 dias: 11, 13, 14 e 15/10"],["2027-11-07",9,"30 de outubro a 7 de novembro","Finados","Peça 4 dias: 1º, 3, 4 e 5/11"],["2027-11-21",9,"13 a 21 de novembro","Proclamação da República","Peça 4 dias: 16 a 19/11"]]};
const HJ=(d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`)(new Date());
const lista=f=>EMENDAS[f||"zero"].filter(x=>x[0]>=HJ);   // data que já passou some sozinha
const PAGINA={
 codigo:"calendario", palavra:"CALENDARIO", origem:"pelo CALENDARIO",
 titulo:"Os feriados de 2027 que viram viagem",
 marca:"Calendário<br>de 2027",
 descricao:"Quais feriados de 2027 dão mais dias de viagem e o que fazer agora.",
 busca:"Calendário para celular com os feriados de 2027 que emendam com o fim de semana. A pessoa diz quantos dias de folga consegue pedir, vê os períodos que rendem mais dias seguidos e marca os passos para viajar. Visual azul-marinho com dourado, fotos e janelas que abrem por cima.",
 rodape:"Imagens ilustrativas.<br>Feriado de estado e de cidade<br>não está nesta lista.",
 lido:"29/12/2026", confira:"Confirme o feriado da sua cidade antes de comprar.",
 abertura:{tela:()=>ANO.tela(),foto:"f-europa.webp",numero:"9 dias",legenda:"de viagem pedindo só 4 dias de folga",texto:"Alguns feriados de 2027 encostam no fim de semana. Veja quais servem para você.",
  tres:{titulo:"Escolha o seu caso",itens:[["Sem pedir folga","3 ou 4 dias seguidos","data"],["Pedindo 1 dia","4 dias seguidos","data"],["Pedindo 3 ou 4 dias","9 dias seguidos","aviao"]]},nota:"O caminho vale para qualquer destino."},
 perguntas:[
  {id:"folga",limpa:"data",curto:"Folga",foto:"p-hora.webp",t:"Quantos dias de folga você consegue pedir?",s:"Fora o feriado e o fim de semana.",o:[["zero","Nenhum","nao"],["um","1 dia","sim"],["semana","3 ou 4 dias","top"]]},
  {id:"destino",curto:"Destino",foto:"p-terra.webp",t:"Para onde você quer ir?",s:"",o:[["brasil","Pelo Brasil","mala"],["fora","Fora do Brasil","aviao"],["nsei","Ainda não sei","duv"]]}],
 nomeLista:(r,n)=>`Seus ${n} passos`,
 resumo:r=>{const L=lista(r.folga),m=Math.max(0,...L.map(x=>x[1]));return{antes:"No seu caso, em 2027 dá para viajar",numero:String(L.length),depois:(L.length===1?"vez":"vezes")+`, com até ${m} dias seguidos`,botao:"Ver as datas",foto:"p-pista.webp",janela:"As suas datas",p:"Os dias contam do primeiro sábado, ou do feriado, até o último dia livre.",
  linhas:L.map(x=>[x[1],"dias",x[2],x[3]+". "+x[4]]),
  aviso:["Carnaval e Corpus Christi","Não são feriados nacionais por lei.|Dependem do estado, da cidade ou da empresa.|A lista oficial de 2027 do governo federal ainda não tinha saído em 29/12/2026."],zap:["Quero viajar numa destas datas","Quero que a VEM me ajude a viajar num destes feriados."]}},
 passos:[
  {id:"data",foto:"p-lista.webp",t:"Escolha a sua data",p:r=>r.data?`Você marcou de ${r.data}. Escolha também uma data reserva.`:"Escolha uma principal e uma reserva.",
   l:["Toque em <b>Ver as datas</b>, no alto da página.","Escolha o período que combina com a sua família.","Anote também uma segunda opção."],
   a:["Ter duas datas ajuda","Se uma ficar cara, você já tem a outra."],n:"Não consegue decidir? Escolha pelo tempo de viagem. Destino longe pede 9 dias."},
  {id:"local",foto:"p-lupa.webp",t:"Confira o feriado da sua cidade",p:"Além dos feriados nacionais, cada estado e cada cidade tem os seus.",
   l:["Procure a lista de feriados no site da prefeitura.","Procure também a do governo do estado.","Veja se a data que você escolheu está lá."],
   oficial:["O estado pode ter o seu feriado, e a cidade pode ter até quatro feriados religiosos, contando a Sexta-Feira Santa.","Lei 9.093, de 1995","https://www.planalto.gov.br/ccivil_03/leis/l9093.htm"],n:"Sem lista no site? Pergunte no trabalho ou na escola das crianças."},
  {id:"folga",foto:"p-embarque.webp",t:"Combine a folga por escrito",p:"Compre a passagem só depois da resposta.",
   l:["Peça os dias com antecedência.","Peça a resposta por mensagem ou e-mail.","Se tem criança, veja o calendário da escola."],
   a:["Emenda não é direito automático","Quem decide a folga da emenda é a empresa ou o órgão onde você trabalha."],n:"Não liberaram? Volte e veja as datas que não pedem folga."},
  {id:"docfora",se:r=>r.destino!=="brasil",foto:"p-programa.webp",t:"Olhe a validade do passaporte",p:"Faça isso antes de comprar, para todos que vão.",
   l:["Abra o passaporte e veja a data de validade.","Veja a regra do país de destino. Alguns pedem meses de sobra.","Vencido ou perto disso? Peça outro agora."],
   oficial:["Para sair do Brasil, o adulto precisa de passaporte válido. Na Argentina, Uruguai, Paraguai, Bolívia, Chile, Peru, Equador, Colômbia e Venezuela, a carteira de identidade (RG) também é aceita.","ANAC, documentos para embarque","https://www.gov.br/anac/pt-br/assuntos/passageiros/documentos-para-embarque/adultos-brasileiros"],n:"Precisa tirar outro? Comece hoje pelo site da Polícia Federal."},
  {id:"docbr",se:r=>r.destino==="brasil",foto:"p-programa.webp",t:"Separe o documento com foto",p:"Faça isso antes de comprar, para todos que vão.",
   l:["Confira se o nome está igual ao que vai na passagem.","Veja se a foto ainda se parece com você.","Criança e adolescente têm regra própria."],
   oficial:["A partir de 16 anos, em voo no Brasil, vale documento de identificação com foto, como RG, CNH ou carteira de trabalho.","ANAC, documentos para embarque","https://www.gov.br/anac/pt-br/assuntos/passageiros/documentos-para-embarque"],n:"Documento perdido? A ANAC aceita o boletim de ocorrência em voo no Brasil."},
  {id:"passagem",foto:"p-aviao.webp",t:"Pesquise a passagem dos dois jeitos",p:"Em dinheiro e em pontos, para as suas duas datas.",
   l:["Procure a ida na véspera e no primeiro dia livre.","Procure a volta no último dia e na manhã seguinte.","Veja o mesmo voo em pontos.","Compare com a mesma mala."],
   a:["Não transfira pontos ainda","Primeiro ache o lugar no voo. Só depois transfira."],link:["Abrir a calculadora","https://vemmilhas.com.br/calculadora/"],n:"Achou caro? Troque o dia da ida ou da volta e olhe de novo."}],
 fim:{titulo:"Data escolhida!",texto:"Quer que a VEM procure a passagem, em dinheiro e em pontos?",pedido:"Já escolhi a data. Quero que a VEM procure a passagem."},
 ajuda:"Quero que a VEM me ajude a escolher a data.",
 tabelas:[{botao:"Todos os feriados de 2027",foto:"p-lista.webp",titulo:"Todos os feriados de 2027",p:"São os feriados nacionais, mais as três datas que mudam de lugar para lugar.",largo:true,
  linhas:[["1º/1","sexta","Ano-Novo",""],["9/2","terça","Carnaval","Confirme a folga","","Muita gente folga, mas não é feriado nacional.|Depende do estado, da cidade ou da empresa.|Confirme no trabalho antes de comprar a passagem."],["26/3","sexta","Sexta-Feira Santa","Feriado religioso, por lei da cidade"],["21/4","quarta","Tiradentes",""],["1º/5","sábado","Dia do Trabalho",""],["27/5","quinta","Corpus Christi","Confirme na sua cidade","","É feriado em muitas cidades, mas não é feriado nacional.|Confirme na sua antes de comprar a passagem."],["7/9","terça","Independência",""],["12/10","terça","Nossa Senhora Aparecida",""],["2/11","terça","Finados",""],["15/11","segunda","Proclamação da República",""],["20/11","sábado","Consciência Negra",""],["25/12","sábado","Natal",""]],
  aviso:["De onde vem esta lista","Os feriados nacionais estão nas leis.|O dia da semana é conta de calendário.|Páscoa em 2027: 28 de março."]}],
 fontes:[["Lei 662, de 1949: feriados nacionais","https://www.planalto.gov.br/ccivil_03/leis/l0662.htm"],["Lei 6.802, de 1980: 12 de outubro","https://www.planalto.gov.br/ccivil_03/leis/l6802.htm"],["Lei 14.759, de 2023: 20 de novembro","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14759.htm"],["Lei 9.093, de 1995: feriados do estado e da cidade","https://www.planalto.gov.br/ccivil_03/leis/l9093.htm"],["ANAC: documentos para embarque","https://www.gov.br/anac/pt-br/assuntos/passageiros/documentos-para-embarque"]]
};
