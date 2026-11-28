/** Caderno de novembro e outubro da família Nogueira, Vila Mariana. Valores em centavos. */

export const MONTHS = [
  { id: "2026-10", label: "Outubro", closed: true },
  { id: "2026-11", label: "Novembro", closed: false },
];

export const INCOME_CATEGORIES = [
  { id: "salario", name: "Salários" },
  { id: "aluguel", name: "Aluguel recebido" },
  { id: "freelance", name: "Freelance" },
];

export const EXPENSE_CATEGORIES = [
  { id: "moradia", name: "Moradia", tint: "#1f4d3a" },
  { id: "alimentacao", name: "Alimentação", tint: "#b8432f" },
  { id: "transporte", name: "Transporte", tint: "#3d6b8a" },
  { id: "educacao", name: "Educação", tint: "#8d6a2f" },
  { id: "saude", name: "Saúde", tint: "#2f7d57" },
  { id: "lazer", name: "Lazer", tint: "#7a4e8a" },
  { id: "pessoal", name: "Pessoal", tint: "#a15c3a" },
  { id: "manutencao", name: "Manutenção", tint: "#4d6a4a" },
  { id: "dividas", name: "Dívidas", tint: "#6e3b3b" },
];

export const ACCOUNTS = [{ id: "itau", name: "Conta Itaú" }];

function entry(id, month, date, kind, category, label, amount) {
  return { id, month, date, kind, category, label, amount, account: "itau" };
}

function bill(id, showIn, due, label, amount, category, status, payee, paidOn) {
  return { id, showIn, due, label, amount, category, status, payee, paidOn: paidOn ?? null };
}

export function categoryById(id) {
  return (
    EXPENSE_CATEGORIES.find((item) => item.id === id) ||
    INCOME_CATEGORIES.find((item) => item.id === id) ||
    null
  );
}

export function buildSeed() {
  const budgets = {
    "2026-10": {
      moradia: 375000,
      alimentacao: 210000,
      transporte: 90000,
      educacao: 130000,
      saude: 90000,
      lazer: 20000,
      pessoal: 35000,
      manutencao: 12000,
      dividas: 18990,
    },
    "2026-11": {
      moradia: 370000,
      alimentacao: 230000,
      transporte: 100000,
      educacao: 135000,
      saude: 95000,
      lazer: 28000,
      pessoal: 40000,
      manutencao: 15000,
      dividas: 18990,
    },
  };

  const entries = [
    entry("out-marina", "2026-10", "2026-10-05", "income", "salario", "Salário Marina Nogueira — analista", 784000),
    entry("out-paulo", "2026-10", "2026-10-07", "income", "salario", "Salário Paulo Nogueira — professor", 526000),
    entry("out-kitnet", "2026-10", "2026-10-10", "income", "aluguel", "Aluguel da kitnet da avó Lúcia", 98000),
    entry("out-aluguel", "2026-10", "2026-10-05", "expense", "moradia", "Aluguel apto Vila Mariana", 245000),
    entry("out-cond", "2026-10", "2026-10-07", "expense", "moradia", "Condomínio Ed. Ipê", 68000),
    entry("out-luz", "2026-10", "2026-10-14", "expense", "moradia", "Conta Enel", 19840),
    entry("out-gas", "2026-10", "2026-10-14", "expense", "moradia", "Gás Comgás", 8120),
    entry("out-agua", "2026-10", "2026-10-16", "expense", "moradia", "Água Sabesp", 9430),
    entry("out-vivo", "2026-10", "2026-10-03", "expense", "moradia", "Internet Vivo fibra", 12990),
    entry("out-mercado", "2026-10", "2026-10-06", "expense", "alimentacao", "Mercado Extra — compra do mês", 151200),
    entry("out-feira", "2026-10", "2026-10-11", "expense", "alimentacao", "Feira da Benedito Calixto", 22400),
    entry("out-pao", "2026-10", "2026-10-18", "expense", "alimentacao", "Padaria e café da semana", 11800),
    entry("out-gasolina", "2026-10", "2026-10-09", "expense", "transporte", "Gasolina Shell — dois tanques", 61200),
    entry("out-escola", "2026-10", "2026-10-08", "expense", "educacao", "Mensalidade Escola Horizonte", 89000),
    entry("out-ingles", "2026-10", "2026-10-20", "expense", "educacao", "Inglês da Clara — CNA", 26000),
    entry("out-amil", "2026-10", "2026-10-10", "expense", "saude", "Plano Amil família", 61200),
    entry("out-farmacia", "2026-10", "2026-10-22", "expense", "saude", "Farmácia Drogasil", 4320),
    entry("out-stream", "2026-10", "2026-10-03", "expense", "lazer", "Netflix e Spotify", 5590),
    entry("out-corte", "2026-10", "2026-10-19", "expense", "pessoal", "Corte de cabelo do Paulo", 4500),
    entry("out-pia", "2026-10", "2026-10-25", "expense", "manutencao", "Desentupidor da pia", 2800),
    entry("out-geladeira", "2026-10", "2026-10-15", "expense", "dividas", "Geladeira Casas Bahia 1/10", 18990),

    entry("nov-marina", "2026-11", "2026-11-05", "income", "salario", "Salário Marina Nogueira — analista", 784000),
    entry("nov-paulo", "2026-11", "2026-11-07", "income", "salario", "Salário Paulo Nogueira — professor", 526000),
    entry("nov-kitnet", "2026-11", "2026-11-10", "income", "aluguel", "Aluguel da kitnet da avó Lúcia", 98000),
    entry("nov-free", "2026-11", "2026-11-18", "income", "freelance", "Identidade visual — Padaria Sol", 120000),
    entry("nov-aluguel", "2026-11", "2026-11-05", "expense", "moradia", "Aluguel apto Vila Mariana", 245000),
    entry("nov-cond", "2026-11", "2026-11-07", "expense", "moradia", "Condomínio Ed. Ipê", 68000),
    entry("nov-luz", "2026-11", "2026-11-12", "expense", "moradia", "Conta Enel", 21430),
    entry("nov-gas", "2026-11", "2026-11-12", "expense", "moradia", "Gás Comgás", 7890),
    entry("nov-agua", "2026-11", "2026-11-14", "expense", "moradia", "Água Sabesp", 9640),
    entry("nov-vivo", "2026-11", "2026-11-16", "expense", "moradia", "Internet Vivo fibra", 12990),
    entry("nov-mercado", "2026-11", "2026-11-02", "expense", "alimentacao", "Mercado Extra — compra grande", 158900),
    entry("nov-feira", "2026-11", "2026-11-08", "expense", "alimentacao", "Feira da Benedito Calixto", 24800),
    entry("nov-pao", "2026-11", "2026-11-09", "expense", "alimentacao", "Padaria e café da semana", 13640),
    entry("nov-horti", "2026-11", "2026-11-15", "expense", "alimentacao", "Hortifruti da semana", 31220),
    entry("nov-ifood", "2026-11", "2026-11-21", "expense", "alimentacao", "iFood sexta — a família em casa", 6890),
    entry("nov-almoco", "2026-11", "2026-11-23", "expense", "alimentacao", "Almoço de domingo no empório", 15470),
    entry("nov-gas1", "2026-11", "2026-11-06", "expense", "transporte", "Gasolina Shell", 31840),
    entry("nov-gas2", "2026-11", "2026-11-20", "expense", "transporte", "Gasolina Shell — segundo tanque", 29650),
    entry("nov-estac", "2026-11", "2026-11-11", "expense", "transporte", "Estacionamento do trabalho", 6400),
    entry("nov-uber", "2026-11", "2026-11-17", "expense", "transporte", "Uber na chuva — Paulo", 4280),
    entry("nov-passe", "2026-11", "2026-11-04", "expense", "transporte", "Passe escolar da Clara", 22000),
    entry("nov-escola", "2026-11", "2026-11-08", "expense", "educacao", "Mensalidade Escola Horizonte", 89000),
    entry("nov-material", "2026-11", "2026-11-13", "expense", "educacao", "Material escolar do 4º ano", 14500),
    entry("nov-ingles", "2026-11", "2026-11-19", "expense", "educacao", "Inglês da Clara — CNA", 26000),
    entry("nov-amil", "2026-11", "2026-11-10", "expense", "saude", "Plano Amil família", 61200),
    entry("nov-farm", "2026-11", "2026-11-18", "expense", "saude", "Farmácia Drogasil — antialérgico", 8740),
    entry("nov-dente", "2026-11", "2026-11-25", "expense", "saude", "Dentista do Paulo — limpeza", 18000),
    entry("nov-stream", "2026-11", "2026-11-03", "expense", "lazer", "Netflix e Spotify", 5590),
    entry("nov-cine", "2026-11", "2026-11-16", "expense", "lazer", "Cinema UCI — família", 7600),
    entry("nov-parque", "2026-11", "2026-11-22", "expense", "lazer", "Parque Ibirapuera — lanche", 4850),
    entry("nov-cabelo", "2026-11", "2026-11-14", "expense", "pessoal", "Cabeleireiro da Marina", 12000),
    entry("nov-roupa", "2026-11", "2026-11-26", "expense", "pessoal", "Roupas da Clara e do Theo — Renner", 18990),
    entry("nov-lamp", "2026-11", "2026-11-27", "expense", "manutencao", "Lâmpada LED da cozinha", 3290),
    entry("nov-geladeira", "2026-11", "2026-11-15", "expense", "dividas", "Geladeira Casas Bahia 2/10", 18990),
  ];

  const bills = [
    bill("out-pago-aluguel", "2026-10", "2026-10-05", "Aluguel Vila Mariana", 245000, "moradia", "pago", "Imobiliária Serra", "2026-10-05"),
    bill("out-pago-cond", "2026-10", "2026-10-07", "Condomínio Ed. Ipê", 68000, "moradia", "pago", "Ed. Ipê", "2026-10-07"),
    bill("out-pago-escola", "2026-10", "2026-10-08", "Escola Horizonte", 89000, "educacao", "pago", "Escola Horizonte", "2026-10-08"),
    bill("out-pago-amil", "2026-10", "2026-10-10", "Amil família", 61200, "saude", "pago", "Amil", "2026-10-10"),
    bill("nov-pago-aluguel", "2026-11", "2026-11-05", "Aluguel Vila Mariana", 245000, "moradia", "pago", "Imobiliária Serra", "2026-11-05"),
    bill("nov-pago-cond", "2026-11", "2026-11-07", "Condomínio Ed. Ipê", 68000, "moradia", "pago", "Ed. Ipê", "2026-11-07"),
    bill("nov-pago-luz", "2026-11", "2026-11-12", "Enel novembro", 21430, "moradia", "pago", "Enel", "2026-11-12"),
    bill("nov-pago-agua", "2026-11", "2026-11-14", "Sabesp novembro", 9640, "moradia", "pago", "Sabesp", "2026-11-14"),
    bill("vivo-dez", "2026-11", "2026-12-02", "Vivo fibra — dezembro", 12990, "moradia", "aberto", "Vivo", null),
    bill("cond-dez", "2026-11", "2026-12-05", "Condomínio Ed. Ipê — dezembro", 68000, "moradia", "aberto", "Ed. Ipê", null),
    bill("escola-dez", "2026-11", "2026-12-08", "Escola Horizonte — dezembro", 89000, "educacao", "aberto", "Escola Horizonte", null),
    bill("amil-dez", "2026-11", "2026-12-10", "Amil família — dezembro", 61200, "saude", "aberto", "Amil", null),
    bill("ipva-dez", "2026-11", "2026-12-15", "IPVA 3ª parcela — Onix", 31218, "transporte", "aberto", "SEFAZ-SP", null),
    bill("geladeira-dez", "2026-11", "2026-12-15", "Geladeira Casas Bahia 3/10", 18990, "dividas", "aberto", "Casas Bahia", null),
  ];

  return {
    version: 1,
    nextId: 100,
    viewMonth: "2026-11",
    household: {
      name: "Família Nogueira",
      place: "Vila Mariana, São Paulo",
      people: "Marina, Paulo, Clara e Theo",
    },
    openingCash: { "2026-10": 248760, "2026-11": 214805 },
    budgets,
    entries,
    bills,
    goals: [
      {
        id: "reserva",
        name: "Reserva de emergência",
        note: "Seis meses de aluguel e mercado, sem mexer no dia a dia.",
        target: 3000000,
        aportes: { "2026-10": 40000, "2026-11": 40000 },
        balances: { "2026-10": 1824000, "2026-11": 1864000 },
      },
      {
        id: "gramado",
        name: "Viagem a Gramado",
        note: "Julho de 2027, quatro dias, hotel e carro já cotados.",
        target: 480000,
        aportes: { "2026-10": 30000, "2026-11": 35000 },
        balances: { "2026-10": 180000, "2026-11": 215000 },
      },
      {
        id: "notebook",
        name: "Notebook da Clara",
        note: "Para o 5º ano. A escola pediu um modelo de R$ 3.200.",
        target: 320000,
        aportes: { "2026-10": 10000, "2026-11": 15000 },
        balances: { "2026-10": 81000, "2026-11": 96000 },
      },
    ],
    notice: "",
  };
}
