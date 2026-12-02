import { createContext, useContext, useState, useEffect } from 'react';

const BibliotecaContext = createContext();

const dadosIniciaisLivros = [
  {
    id: 'LIT-001',
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    isbn: '9788535914849',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2016',
    localizacao: 'Estante A - Prateleira 03',
    descricao:
      'Um dos grandes clássicos da literatura brasileira, narrado por Bento Santiago, que revisita sua juventude e sua relação com Capitu.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
  {
    id: 'LIT-014',
    titulo: 'A hora da estrela',
    autor: 'Clarice Lispector',
    isbn: '9788532508126',
    categoria: 'Romance',
    editora: 'Rocco',
    ano: '2017',
    localizacao: 'Estante A - Prateleira 05',
    descricao:
      'A história de Macabéa, uma jovem datilógrafa alagoana vivendo no Rio de Janeiro, narrada por Rodrigo S.M.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
  {
    id: 'LIT-029',
    titulo: 'Torto arado',
    autor: 'Itamar Vieira Junior',
    isbn: '9786580309313',
    categoria: 'Ficção brasileira',
    editora: 'Todavia',
    ano: '2019',
    localizacao: 'Estante B - Prateleira 02',
    descricao:
      'Nas profundezas do sertão baiano, as irmãs Bibiana e Belonísia encontram uma velha e misteriosa faca na mala guardada sob a cama da avó.',
    status: 'Emprestado',
    emprestimoAtual: {
      leitor: 'Mariana Costa',
      retirada: '18 jun 2025',
      devolucao: '25 jun 2025',
    },
  },
  {
    id: 'LIT-042',
    titulo: 'O avesso da pele',
    autor: 'Jeferson Tenório',
    isbn: '9788535933390',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2020',
    localizacao: 'Estante A - Prateleira 03',
    descricao: 'Clássico da literatura brasileira.',
    status: 'Disponível',
    emprestimoAtual: null,
  },
  {
    id: 'LIT-058',
    titulo: 'Quarto de despejo',
    autor: 'Carolina Maria de Jesus',
    isbn: '9788508171279',
    categoria: 'Biografia',
    editora: 'Ática',
    ano: '2014',
    localizacao: 'Estante C - Prateleira 01',
    descricao:
      'Diário da catadora de papel Carolina Maria de Jesus, retratando o cotidiano na favela do Canindé, em São Paulo.',
    status: 'Atrasado',
    emprestimoAtual: {
      leitor: 'Lucas Oliveira',
      retirada: '02 jun 2025',
      devolucao: '12 jun 2025',
    },
  },
  {
    id: 'LIT-073',
    titulo: 'Capitães da Areia',
    autor: 'Jorge Amado',
    isbn: '9788535914061',
    categoria: 'Romance',
    editora: 'Companhia das Letras',
    ano: '2009',
    localizacao: 'Estante A - Prateleira 04',
    descricao:
      'A vida de um grupo de meninos abandonados que crescem nas ruas de Salvador.',
    status: 'Atrasado',
    emprestimoAtual: {
      leitor: 'João Pedro Lima',
      retirada: '05 jun 2025',
      devolucao: '15 jun 2025',
    },
  },
];

const dadosIniciaisEmprestimos = [
  {
    id: 'LIT-029',
    livro: 'Torto arado',
    autor: 'Itamar Vieira Junior',
    leitor: 'Mariana Costa',
    matricula: 'USR-0042',
    retirada: '18 jun 2025',
    devolucaoPrevista: '25 jun 2025',
    situacao: 'Emprestado',
  },
  {
    id: 'LIT-073',
    livro: 'Capitães da Areia',
    autor: 'Jorge Amado',
    leitor: 'João Pedro Lima',
    matricula: 'USR-0019',
    retirada: '05 jun 2025',
    devolucaoPrevista: '15 jun 2025',
    situacao: 'Em atraso',
  },
  {
    id: 'LIT-088',
    livro: 'Sapiens',
    autor: 'Yuval Noah Harari',
    leitor: 'Rafael Almeida',
    matricula: 'USR-0031',
    retirada: '17 jun 2025',
    devolucaoPrevista: '27 jun 2025',
    situacao: 'Emprestado',
  },
  {
    id: 'LIT-091',
    livro: '1984',
    autor: 'George Orwell',
    leitor: 'Lucas Ferreira',
    matricula: 'USR-0054',
    retirada: '06 jun 2025',
    devolucaoPrevista: '16 jun 2025',
    situacao: 'Em atraso',
  },
  {
    id: 'LIT-104',
    livro: 'O cortiço',
    autor: 'Aluísio Azevedo',
    leitor: 'Beatriz Souza',
    matricula: 'USR-0063',
    retirada: '07 jun 2025',
    devolucaoPrevista: '17 jun 2025',
    situacao: 'Em atraso',
  },
  {
    id: 'LIT-014',
    livro: 'A hora da estrela',
    autor: 'Clarice Lispector',
    leitor: 'Ana Beatriz Santos',
    matricula: 'USR-0018',
    retirada: '01 jun 2025',
    devolucaoPrevista: '10 jun 2025',
    situacao: 'Devolvido',
  },
];

export function BibliotecaProvider({ children }) {
  const [livros, setLivros] = useState(() => {
    const salvos = localStorage.getItem('bibliotech_livros');
    return salvos ? JSON.parse(salvos) : dadosIniciaisLivros;
  });

  const [emprestimos, setEmprestimos] = useState(() => {
    const salvos = localStorage.getItem('bibliotech_emprestimos');
    return salvos ? JSON.parse(salvos) : dadosIniciaisEmprestimos;
  });

  useEffect(() => {
    localStorage.setItem('bibliotech_livros', JSON.stringify(livros));
  }, [livros]);

  useEffect(() => {
    localStorage.setItem('bibliotech_emprestimos', JSON.stringify(emprestimos));
  }, [emprestimos]);

  const registrarEmprestimo = (novoEmp) => {
    setEmprestimos((prev) => [novoEmp, ...prev]);
    setLivros((prev) =>
      prev.map((l) =>
        l.id === novoEmp.id
          ? {
              ...l,
              status: 'Emprestado',
              emprestimoAtual: {
                leitor: novoEmp.leitor,
                retirada: novoEmp.retirada,
                devolucao: novoEmp.devolucaoPrevista,
              },
            }
          : l
      )
    );
  };

  const registrarDevolucao = (livroId) => {
    setEmprestimos((prev) =>
      prev.map((e) => (e.id === livroId ? { ...e, situacao: 'Devolvido' } : e))
    );
    setLivros((prev) =>
      prev.map((l) =>
        l.id === livroId
          ? { ...l, status: 'Disponível', emprestimoAtual: null }
          : l
      )
    );
  };

  const resetarSistema = () => {
    localStorage.removeItem('bibliotech_livros');
    localStorage.removeItem('bibliotech_emprestimos');
    window.location.reload();
  };

  return (
    <BibliotecaContext.Provider
      value={{
        livros,
        setLivros,
        emprestimos,
        registrarEmprestimo,
        registrarDevolucao,
        resetarSistema,
      }}
    >
      {children}
    </BibliotecaContext.Provider>
  );
}

export const useBiblioteca = () => useContext(BibliotecaContext);