/* ══ Currículo de la 8262 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8262', modulos: [{id: 'A', c: '#A1222B'}, {id: 'B', c: '#1F5673'}, {id: 'C', c: '#0E7C66'}]};
const RA = raDe([
  ['Conhecer os princípios em que se fundamentam os DSS.', _('Reconocer las partes de un DSS y comparar criterios de decisión.', 'Recognise the parts of a DSS and compare decision criteria.', 'Reconhecer as partes de um DSS e comparar critérios de decisão.')],
  ['Reconhecer as diferentes taxonomias dos DSS.', _('Clasificar casos en los cinco tipos de Power.', 'Classify cases into Power’s five types.', 'Classificar casos nos cinco tipos de Power.')],
  ['Distinguir entre as abordagens Data-Driven e Model-Driven.', _('Decidir si un caso parte de un modelo o de datos y trabajar los dos enfoques.', 'Decide whether a case starts from a model or from data, and work with both approaches.', 'Decidir se um caso parte de um modelo ou de dados e trabalhar as duas abordagens.')],
  ['Conhecer diferentes ferramentas e princípios matemáticos em que se baseiam os diferentes tipos de DSS.', _('Calcular valor esperado, valor de la información, precio sombra, soporte, confianza y entropía.', 'Compute expected value, value of information, shadow price, support, confidence and entropy.', 'Calcular valor esperado, valor da informação, preço-sombra, suporte, confiança e entropia.')],
  ['Desenhar a possível implementação e implantação de um DSS.', _('Ordenar un motor de reglas y fijar su umbral según los costes. La implantación real no se trabaja.', 'Order a rule engine and set its threshold according to costs. Real deployment is not covered.', 'Ordenar um motor de regras e fixar o seu limiar segundo os custos. A implantação real não se trabalha.')],
  ['Identificar os sistemas de regras como núcleo do motor de um DSS Data-Driven.', _('Construir reglas a partir de datos y ver cómo decide el motor.', 'Build rules from data and see how the engine decides.', 'Construir regras a partir de dados e ver como decide o motor.')],
  ['Analisar casos reais de aplicação de DSS a diferentes âmbitos produtivos.', _('Analizar casos simulados de varios sectores. Los casos reales se ven en clase.', 'Analyse simulated cases from several sectors. Real cases are seen in class.', 'Analisar casos simulados de vários setores. Os casos reais veem-se na aula.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA1', 'RA2', 'RA3', 'RA7'], t: _('Tipos y partes de un DSS', 'Types and parts of a DSS', 'Tipos e partes de um DSS')},
  {id: 'B1', mod: 'B', ra: ['RA1', 'RA4'], t: _('Decisión con incertidumbre', 'Decision under uncertainty', 'Decisão com incerteza')},
  {id: 'B2', mod: 'B', ra: ['RA4'], t: _('Riesgo y valor de la información', 'Risk and value of information', 'Risco e valor da informação')},
  {id: 'B3', mod: 'B', ra: ['RA3', 'RA4'], t: _('Modelo de optimización y análisis «¿y si…?»', 'Optimization model and what-if analysis', 'Modelo de otimização e análise «e se…?»')},
  {id: 'C1', mod: 'C', ra: ['RA3', 'RA4', 'RA6'], t: _('Reglas de clasificación', 'Classification rules', 'Regras de classificação')},
  {id: 'C2', mod: 'C', ra: ['RA5', 'RA6'], t: _('Motor de reglas', 'Rule engine', 'Motor de regras')},
  {id: 'C3', mod: 'C', ra: ['RA5', 'RA7'], t: _('Umbral y coste de equivocarse', 'Threshold and cost of errors', 'Limiar e custo de errar')}
];
const MISIONES = [
  {id: 'tipos', hub: _('Tipos', 'Types', 'Tipos'), ico: 'grid', c: '#A1222B', temas: ['A1'], t: _('¿Qué tipo de DSS es?', 'What type of DSS is it?', 'Que tipo de DSS é?'), d: _('Clasifica casos y descubre qué deduce un motor de inferencia.', 'Classify cases and find out what an inference engine deduces.', 'Classifique casos e descubra o que deduz um motor de inferência.')},
  {id: 'matriz', hub: _('Matriz', 'Matrix', 'Matriz'), ico: 'scale', c: '#1F5673', temas: ['B1'], t: _('Decidir sin probabilidades', 'Deciding without probabilities', 'Decidir sem probabilidades'), d: _('Edita los pagos y mira cómo cambia la elección según el criterio.', 'Edit the payoffs and see how the choice changes with the criterion.', 'Edite os ganhos e veja como muda a escolha segundo o critério.')},
  {id: 'arbol', hub: _('Información', 'Information', 'Informação'), ico: 'search', c: '#6A4C93', temas: ['B2'], t: _('¿Cuánto vale saber más?', 'What is it worth to know more?', 'Quanto vale saber mais?'), d: _('Cambia la probabilidad y la calidad de un estudio y calcula si compensa pagarlo.', 'Change the probability and the quality of a study and work out whether it is worth paying for.', 'Mude a probabilidade e a qualidade de um estudo e calcule se compensa pagá-lo.')},
  {id: 'modelo', hub: _('Modelo', 'Model', 'Modelo'), ico: 'sliders', c: '#8A5A00', temas: ['B3'], t: _('¿Y si hubiera más recursos?', 'What if there were more resources?', 'E se houvesse mais recursos?'), d: _('Arrastra el plan de producción y mira qué recurso limita.', 'Drag the production plan and see which resource is limiting.', 'Arraste o plano de produção e veja que recurso limita.')},
  {id: 'reglas', hub: _('Reglas', 'Rules', 'Regras'), ico: 'form', c: '#0E7C66', temas: ['C1'], t: _('Encontrar reglas en los datos', 'Finding rules in the data', 'Encontrar regras nos dados'), d: _('Combina condiciones y mide soporte, confianza y lift.', 'Combine conditions and measure support, confidence and lift.', 'Combine condições e meça suporte, confiança e lift.')},
  {id: 'motor', hub: _('Motor', 'Engine', 'Motor'), ico: 'cpu', c: '#454A5C', temas: ['C2'], t: _('El motor que dispara reglas', 'The engine that fires rules', 'O motor que dispara regras'), d: _('Ordena y activa reglas para acertar más clientes.', 'Order and switch on rules to get more customers right.', 'Ordene e ative regras para acertar em mais clientes.')},
  {id: 'umbral', hub: _('Umbral', 'Threshold', 'Limiar'), ico: 'target', c: '#B5452B', temas: ['C3'], t: _('El umbral más barato', 'The cheapest threshold', 'O limiar mais barato'), d: _('Mueve el umbral de aviso y equilibra los dos tipos de error.', 'Move the alert threshold and balance the two types of error.', 'Mova o limiar de aviso e equilibre os dois tipos de erro.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Savage, L. J. (1951). The theory of statistical decision. Journal of the American Statistical Association, 46(253), 55–67.', doi: '10.1080/01621459.1951.10500768'},
  {txt: 'Howard, R. A. (1966). Information value theory. IEEE Transactions on Systems Science and Cybernetics, 2(1), 22–26.', doi: '10.1109/TSSC.1966.300074'},
  {txt: 'Quinlan, J. R. (1986). Induction of decision trees. Machine Learning, 1, 81–106.', doi: '10.1007/BF00116251'},
  {txt: 'Agrawal, R., Imieliński, T. & Swami, A. (1993). Mining association rules between sets of items in large databases. ACM SIGMOD Record, 22(2), 207–216.', doi: '10.1145/170036.170072'},
  {txt: 'Power, D. J. (2002). Decision Support Systems: Concepts and Resources for Managers. Quorum Books.'},
  {txt: 'Lindley, D. V. Principios de la teoría de la decisión. Vicens-Vives. (Bibliografía de la guía docente.)'}];
