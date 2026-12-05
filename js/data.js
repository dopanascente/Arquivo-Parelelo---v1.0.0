/* Dados FICTÍCIOS (Doc 03 §7). Nada aqui é real: escolas, pessoas e materiais são inventados. */
var AP=window.AP=window.AP||{};
AP.EIXOS={
educacao:{n:"01",nome:"Acesso à educação",pasta:"educacao",cor:"verde",d:"Apostilas, resumos, exercícios e materiais de revisão."},
memoria:{n:"02",nome:"Memória escolar",pasta:"memoria",cor:"azul",d:"O que a escola produziu e não deveria sumir: provas, atividades, documentos e relatos, em ordem cronológica."},
popular:{n:"03",nome:"Inteligência popular",pasta:"inteligencia-popular",cor:"amar",d:"Tutoriais, reparos, experimentos e soluções que a comunidade inventou na prática."}};
AP.USERS=["Estudante Demo 1","Estudante Demo 2","Estudante Demo 3","Colaborador Demo","Moderadora Demo","Professor Demo"];
AP.MOTIVOS=["Informação incorreta","Violação de privacidade","Direitos autorais","Spam","Assédio","Conteúdo inadequado","Fraude","Outro motivo"];
AP.DISC=[["Como organizar provas antigas?","Estudante Demo 1","Ideias de categorias e de como remover nomes dos documentos antes de arquivar."],
["Como indicar a origem de um resumo?","Colaborador Demo","Quando o autor é desconhecido, vale marcar a ficha como Não verificado."],
["Vale guardar fotos de eventos?","Professor Demo","Só com autorização e sem identificar estudantes."],
["Reparo elétrico: o que evitar?","Colaborador Demo","Cuidados antes de publicar um tutorial que envolva risco."],
["Que disciplinas faltam no acervo?","Moderadora Demo","Lista aberta de lacunas para a comunidade completar."]];
var ES=["Escola Demonstrativa Norte","Escola Demonstrativa Sul","Escola Demonstrativa Leste"],PR=["Professor Demo A","Professor Demo B","Professor Demo C"],TU=["1º ano","2º ano","3º ano"];
var NV="Não verificado",RV="Em revisão",CO="Em construção",AC="Atualizado pela comunidade",OC="Origem conhecida";
/* [eixo, categoria, título, descrição, escola, disciplina, ano, tipo, status, nota de exemplo] */
var RAW=[
["educacao","Biologia","Resumo de Biologia, 2º bimestre","Escrito pela turma, revisado por colaboradores.",0,"Biologia",2026,"PDF",RV,4.6],
["memoria","Provas","Prova de Matemática, turma anterior","Guardada para revisão; sem dados pessoais.",1,"Matemática",2025,"PDF",OC,4.2],
["popular","Reparos","Como consertar um carregador de fone","Passo a passo com materiais simples e cuidados de segurança.",2,"Física",2026,"TXT",NV,3.9],
["educacao","Física","Apostila de Física: cinemática","Com exercícios resolvidos.",0,"Física",2026,"PDF",AC,4.8],
["memoria","Provas","Prova de História, 1º bimestre","Guardada para as próximas turmas.",1,"História",2024,"PDF",OC,4.0],
["popular","Gambiarras","Suporte de celular com papelão","Passo a passo ilustrado.",2,"Artes",2026,"TXT",NV,4.1],
["educacao","Química","Lista de Química: ligações","Para revisar antes da prova.",1,"Química",2025,"PDF",CO,3.8],
["memoria","Projetos","Feira de Ciências: relatório","Registro de como foi feito.",2,"Ciências",2023,"PDF",RV,4.4],
["popular","Dicas","Como estudar com mapas mentais","Método testado por um colega.",0,"Português",2026,"TXT",NV,4.5],
["educacao","Português","Gramática resumida (texto original da turma)","Versão leve para conexão lenta.",2,"Português",2025,"TXT",AC,4.3],
["memoria","Documentos","Atas do grêmio, 2022 (sem dados pessoais)","Memória da turma, em ordem.",0,"Outras",2022,"PDF",OC,4.7],
["popular","Projetos","Horta da escola","Como começou e como manter.",1,"Biologia",2024,"TXT",CO,4.9],
["educacao","Matemática","Exercícios de funções do 1º grau","Lista com gabarito comentado.",0,"Matemática",2026,"PDF",RV,4.0],
["memoria","Atividades","Atividades de Geografia, 2023","Mapas e escalas.",1,"Geografia",2023,"PDF",NV,3.7],
["popular","Experimentos","Vulcão de bicarbonato","Receita, resultado e o que deu errado.",2,"Química",2025,"TXT",AC,4.6],
["educacao","História","Linha do tempo: Brasil Império","Resumo em tópicos.",2,"História",2025,"PDF",CO,3.9],
["memoria","Relatos","Relato: a primeira feira de ciências","Texto de ex-aluno; origem informada pelo autor.",2,"Ciências",2021,"TXT",NV,4.2],
["popular","Tecnologia","Rede wi-fi do laboratório: guia rápido","Dicas de configuração.",0,"Informática",2026,"TXT",RV,4.0],
["educacao","Geografia","Resumo de climas do Brasil","Quadro comparativo.",1,"Geografia",2026,"PDF",OC,4.4],
["memoria","Registros","Cronograma do ano letivo de 2022","Datas importantes do ano.",0,"Outras",2022,"PDF",OC,3.8],
["popular","Reparos","Consertar a dobradiça de um armário","Ferramentas e passos.",1,"Artes",2025,"TXT",NV,3.6],
["educacao","Ciências","Ciclo da água: roteiro de estudo","Perguntas e respostas.",2,"Ciências",2024,"PDF",AC,4.5],
["memoria","Provas","Prova de Química, 3º bimestre","Com gabarito.",2,"Química",2024,"PDF",RV,4.1],
["popular","Projetos","Projeto de reciclagem de papel","Materiais e etapas.",0,"Ciências",2025,"TXT",CO,4.3]];
AP.ITENS=RAW.map(function(r,i){var n=i+1,u=AP.USERS[i%6];return{id:"material-"+("00"+n).slice(-3),numeroRegistro:"#"+("000"+n).slice(-4),titulo:r[2],descricao:r[3],eixo:r[0],categoria:r[1],escola:ES[r[4]],disciplina:r[5],professor:PR[i%3],turma:TU[(i+1)%3],ano:r[6],autor:u,dataPublicacao:r[6]+"-"+("0"+(i%9+1)).slice(-2)+"-"+(10+i%18),tipoArquivo:r[7],status:r[8],origem:"Enviado por "+u+" (usuário fictício)",avaliacao:r[9]}});
