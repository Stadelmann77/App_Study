// ═══════════════════════════════════════════════════════════════
// POO DATA — Migrated from POO Master v4 with expanded theory & links
// ═══════════════════════════════════════════════════════════════

import { DiagramHeranca, DiagramEncapsulamento, DiagramRelacionamentos, DiagramCasosDeUso, DiagramSequencia, DiagramEstados, DiagramAtividade, DiagramSOLID } from "../components/Diagrams";

export const POO_MODULES = [
    { id: "m1", icon: "🧱", title: "Paradigma OO & Fundamentos", color: "#6C63FF", week: 1 },
    { id: "m2", icon: "☕", title: "Java Básico", color: "#059669", week: 1 },
    { id: "m3", icon: "🏗️", title: "Classes, Objetos & Construtores", color: "#DC6803", week: 2 },
    { id: "m4", icon: "🔐", title: "Encapsulamento & Modificadores", color: "#9333EA", week: 2 },
    { id: "m5", icon: "🧬", title: "Herança & Associação", color: "#0284C7", week: 3 },
    { id: "m6", icon: "🎭", title: "Polimorfismo & Abstração", color: "#B45309", week: 3 },
    { id: "m7", icon: "📐", title: "UML — Diagramas Estruturais", color: "#7C3AED", week: 3 },
    { id: "m8", icon: "🔄", title: "UML — Diag. Comportamentais", color: "#0F766E", week: 4 },
    { id: "m9", icon: "📦", title: "Coleções Java", color: "#BE185D", week: 4 },
    { id: "m10", icon: "🏆", title: "Boas Práticas & SOLID", color: "#1D4ED8", week: 4 },
    { id: "m11", icon: "🎯", title: "Análise & Projeto OO", color: "#4D7C0F", week: 4 },
];

export const POO_DIAGRAMS = {
    m4: DiagramEncapsulamento, m5: DiagramHeranca, m7: DiagramRelacionamentos,
    m8_uc: DiagramCasosDeUso, m8_seq: DiagramSequencia, m8_est: DiagramEstados,
    m8_ativ: DiagramAtividade, m10: DiagramSOLID,
};

export const POO_EXTRA_DIAGRAMS = {
    m8: [DiagramCasosDeUso, DiagramSequencia, DiagramEstados, DiagramAtividade],
    m5: [DiagramHeranca],
};

export const POO_STEPS = {
    m3: [
        { title: "1. Classe vazia", explain: "Uma classe é o molde. Declaramos com 'class' seguido do nome em PascalCase.", code: `public class Pessoa {\n    // classe vazia — vamos preencher\n}`, note: "O arquivo deve se chamar Pessoa.java" },
        { title: "2. Atributos", explain: "Atributos definem o ESTADO — o que o objeto 'sabe'. Devem ser private (encapsulamento).", code: `public class Pessoa {\n    private String nome;\n    private int idade;\n    private double altura;\n    private boolean ativo;\n}`, note: "private = só a própria classe acessa" },
        { title: "3. Construtor", explain: "O construtor é chamado pelo 'new'. Mesmo nome da classe, sem tipo de retorno.", code: `public class Pessoa {\n    private String nome;\n    private int idade;\n    private double altura;\n\n    public Pessoa(String nome, int idade, double altura) {\n        this.nome = nome;   // this = atributo\n        this.idade = idade; // nome = parâmetro\n        this.altura = altura;\n    }\n}`, note: "this.atributo = param — distingue atributo do parâmetro" },
        { title: "4. Getters e Setters", explain: "Como atributos são private, precisamos de 'portas' para acessá-los. Setter pode validar.", code: `// Getter — retorna valor\npublic String getNome() { return nome; }\n\n// Setter — valida antes de modificar\npublic void setIdade(int idade) {\n    if (idade < 0 || idade > 150) {\n        System.out.println("Idade inválida!");\n        return;\n    }\n    this.idade = idade;\n}`, note: "Getter: getNomeAtributo() · Setter: setNomeAtributo(valor)" },
        { title: "5. Métodos de negócio", explain: "Definem o COMPORTAMENTO — o que o objeto 'faz'. Além de getters/setters.", code: `public boolean ehMaiorDeIdade() {\n    return idade >= 18;\n}\n\npublic String apresentar() {\n    return "Olá! Sou " + nome + ", "\n        + idade + " anos, " + altura + "m";\n}`, note: "Métodos encapsulam regras de negócio" },
        { title: "6. Uso completo", explain: "Criando objetos e usando tudo junto.", code: `public static void main(String[] args) {\n    Pessoa p1 = new Pessoa("Ana", 25, 1.65);\n    Pessoa p2 = new Pessoa("Carlos", 30, 1.80);\n    \n    System.out.println(p1.apresentar());\n    System.out.println(p2.ehMaiorDeIdade()); // true\n    \n    p1.setIdade(-5); // "Idade inválida!"\n}`, output: "Olá! Sou Ana, 25 anos, 1.65m\ntrue\nIdade inválida!" },
    ],
    m5: [
        { title: "1. Superclasse", explain: "A classe base define atributos e métodos comuns a todos os subtipos.", code: `public abstract class Funcionario {\n    private String nome, cpf;\n\n    public Funcionario(String nome, String cpf) {\n        this.nome = nome;\n        this.cpf = cpf;\n    }\n\n    public abstract double calcularSalario();\n\n    public String getInfo() {\n        return nome + " (CPF: " + cpf + ")";\n    }\n}`, note: "abstract = não pode instanciar diretamente. Subclasses DEVEM implementar calcularSalario()." },
        { title: "2. Primeira subclasse", explain: "Gerente É UM Funcionário — herda tudo e adiciona o específico.", code: `public class Gerente extends Funcionario {\n    private double salarioBase;\n    private double bonus;\n\n    public Gerente(String nome, String cpf,\n            double salarioBase, double bonus) {\n        super(nome, cpf); // PRIMEIRO: chama pai\n        this.salarioBase = salarioBase;\n        this.bonus = bonus;\n    }\n\n    @Override\n    public double calcularSalario() {\n        return salarioBase + bonus;\n    }\n\n    @Override\n    public String getInfo() {\n        return super.getInfo() + " [Gerente]";\n    }\n}`, note: "super() DEVE ser a 1ª instrução do construtor. @Override avisa o compilador." },
        { title: "3. Mais subclasses", explain: "Cada tipo de funcionário calcula salário de forma diferente.", code: `public class Vendedor extends Funcionario {\n    private double salarioBase;\n    private double comissao;\n\n    public Vendedor(String n, String c, double s, double com) {\n        super(n, c);\n        this.salarioBase = s;\n        this.comissao = com;\n    }\n\n    @Override\n    public double calcularSalario() {\n        return salarioBase + comissao;\n    }\n}\n\npublic class Estagiario extends Funcionario {\n    private double valorHora;\n    private int horas;\n\n    @Override\n    public double calcularSalario() {\n        return valorHora * horas;\n    }\n}` },
        { title: "4. Polimorfismo!", explain: "O MESMO código processa TIPOS DIFERENTES — a JVM escolhe o método correto em runtime.", code: `List<Funcionario> equipe = new ArrayList<>();\nequipe.add(new Gerente("Ana", "111", 8000, 2000));\nequipe.add(new Vendedor("Bruno", "222", 3000, 1500));\nequipe.add(new Estagiario("Carla", "333", 20, 100));\n\ndouble totalFolha = 0;\nfor (Funcionario f : equipe) {\n    double sal = f.calcularSalario(); // versão correta!\n    System.out.println(f.getInfo() + " → R$" + sal);\n    totalFolha += sal;\n}\nSystem.out.println("Total: R$" + totalFolha);`, output: "Ana (CPF: 111) [Gerente] → R$10000.0\nBruno (CPF: 222) → R$4500.0\nCarla (CPF: 333) → R$2000.0\nTotal: R$16500.0", note: "Sem polimorfismo, precisaríamos de if/else para cada tipo!" },
    ],
    m9: [
        { title: "1. Problema dos Arrays", explain: "Arrays têm tamanho FIXO. Para adicionar, precisa criar novo e copiar tudo.", code: `String[] nomes = new String[3];\nnomes[0] = "Ana";\nnomes[1] = "Bruno";\nnomes[2] = "Carlos";\n// Quero mais um? Preciso copiar tudo!\nString[] novo = new String[4];\nfor (int i = 0; i < nomes.length; i++)\n    novo[i] = nomes[i];\nnovo[3] = "Diana";`, note: "Arrays: úteis quando tamanho é FIXO e CONHECIDO." },
        { title: "2. ArrayList", explain: "Cresce automaticamente. Mantém ordem de inserção, permite duplicatas.", code: `ArrayList<String> nomes = new ArrayList<>();\nnomes.add("Ana");\nnomes.add("Bruno");\nnomes.add("Ana"); // duplicata OK!\n\nSystem.out.println(nomes.size());      // 3\nSystem.out.println(nomes.get(1));      // Bruno\nSystem.out.println(nomes.contains("Ana")); // true\n\nnomes.remove("Bruno");\nfor (String n : nomes)\n    System.out.println("→ " + n);`, output: "3\nBruno\ntrue\n→ Ana\n→ Ana" },
        { title: "3. HashMap", explain: "Pares chave→valor. Busca O(1) — extremamente rápido.", code: `HashMap<String, Integer> estoque = new HashMap<>();\nestoque.put("Notebook", 15);\nestoque.put("Mouse", 200);\nestoque.put("Teclado", 80);\n\nSystem.out.println(estoque.get("Mouse")); // 200\n\nfor (Map.Entry<String, Integer> e : estoque.entrySet())\n    System.out.println(e.getKey() + ": " + e.getValue());`, output: "200\nNotebook: 15\nMouse: 200\nTeclado: 80" },
        { title: "4. HashSet", explain: "Sem duplicatas. Sem ordem garantida. Útil para conjuntos únicos.", code: `HashSet<String> tags = new HashSet<>();\ntags.add("java");\ntags.add("oop");\ntags.add("java"); // ignorada! duplicata\n\nSystem.out.println(tags.size()); // 2\nSystem.out.println(tags.contains("oop")); // true`, output: "2\ntrue" },
        { title: "5. equals + hashCode", explain: "CRUCIAL para objetos em coleções hash. Sem eles, dois objetos iguais por conteúdo são tratados como diferentes.", code: `class Aluno {\n    String matricula;\n    // ...\n\n    @Override\n    public boolean equals(Object o) {\n        if (!(o instanceof Aluno)) return false;\n        return matricula.equals(((Aluno) o).matricula);\n    }\n\n    @Override\n    public int hashCode() {\n        return Objects.hash(matricula);\n    }\n}`, note: "Regra: equals==true → MESMO hashCode. Sem isso, HashSet e HashMap falham!" },
    ],
};
