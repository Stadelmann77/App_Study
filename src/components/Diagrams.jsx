// ═══════════════════════════════════════════════════════════════
// SVG UML DIAGRAM COMPONENTS — Extracted from POO Master v4
// ═══════════════════════════════════════════════════════════════

function UMLClass({ x, y, name, stereotype, attrs = [], methods = [], color = "#6C63FF", abstract: isAbstract = false }) {
    const w = 200, pad = 8;
    const attrH = Math.max(attrs.length, 1) * 20 + 12;
    const methH = Math.max(methods.length, 1) * 20 + 12;
    const headerH = stereotype ? 50 : 34;
    const totalH = headerH + attrH + methH;
    return (
        <g>
            <rect x={x} y={y} width={w} height={totalH} rx={5} fill="#0D0D1A" stroke={color} strokeWidth={1.5} />
            <rect x={x} y={y} width={w} height={headerH} rx={5} fill={color + "30"} />
            <rect x={x} y={y + headerH - 5} width={w} height={5} fill={color + "30"} />
            {stereotype && <text x={x + w / 2} y={y + 15} textAnchor="middle" fill={color} fontSize={9} fontStyle="italic">«{stereotype}»</text>}
            <text x={x + w / 2} y={y + (stereotype ? 33 : 22)} textAnchor="middle" fill="#E8E8F0" fontSize={12} fontWeight="bold" fontStyle={isAbstract ? "italic" : "normal"}>{name}</text>
            <line x1={x} y1={y + headerH} x2={x + w} y2={y + headerH} stroke={color + "55"} strokeWidth={1} />
            {attrs.length > 0 ? attrs.map((a, i) => (
                <text key={i} x={x + pad} y={y + headerH + 16 + i * 20} fill="#A8D8E8" fontSize={10} fontFamily="monospace">{a}</text>
            )) : <text x={x + pad} y={y + headerH + 16} fill="#333348" fontSize={10} fontFamily="monospace">—</text>}
            <line x1={x} y1={y + headerH + attrH} x2={x + w} y2={y + headerH + attrH} stroke={color + "33"} strokeWidth={1} />
            {methods.length > 0 ? methods.map((m, i) => (
                <text key={i} x={x + pad} y={y + headerH + attrH + 16 + i * 20} fill="#A8E8A8" fontSize={10} fontFamily="monospace">{m}</text>
            )) : <text x={x + pad} y={y + headerH + attrH + 16} fill="#333348" fontSize={10} fontFamily="monospace">—</text>}
        </g>
    );
}

function UMLArrow({ x1, y1, x2, y2, type = "assoc", label = "", color = "#8888AA" }) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / len, uy = dy / len;
    const s = 10;
    const midX = (x1 + x2) / 2, midY = (y1 + y2) / 2;
    return (
        <g>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} strokeDasharray={type === "realize" ? "5,3" : "none"} />
            {type === "inherit" && <polygon points={`${x2},${y2} ${x2 - s * ux + s * 0.5 * uy},${y2 - s * uy - s * 0.5 * ux} ${x2 - s * ux - s * 0.5 * uy},${y2 - s * uy + s * 0.5 * ux}`} fill="#0D0D1A" stroke={color} strokeWidth={1.5} />}
            {(type === "assoc" || type === "realize") && <polyline points={`${x2 - s * ux + s * 0.4 * uy},${y2 - s * uy - s * 0.4 * ux} ${x2},${y2} ${x2 - s * ux - s * 0.4 * uy},${y2 - s * uy + s * 0.4 * ux}`} fill="none" stroke={color} strokeWidth={1.5} />}
            {type === "compose" && (<><polygon points={`${x1},${y1} ${x1 + 10 * ux - 6 * uy},${y1 + 10 * uy + 6 * ux} ${x1 + 20 * ux},${y1 + 20 * uy} ${x1 + 10 * ux + 6 * uy},${y1 + 10 * uy - 6 * ux}`} fill={color} stroke={color} /><polyline points={`${x2 - s * ux + s * 0.4 * uy},${y2 - s * uy - s * 0.4 * ux} ${x2},${y2} ${x2 - s * ux - s * 0.4 * uy},${y2 - s * uy + s * 0.4 * ux}`} fill="none" stroke={color} strokeWidth={1.5} /></>)}
            {type === "aggregate" && (<><polygon points={`${x1},${y1} ${x1 + 10 * ux - 6 * uy},${y1 + 10 * uy + 6 * ux} ${x1 + 20 * ux},${y1 + 20 * uy} ${x1 + 10 * ux + 6 * uy},${y1 + 10 * uy - 6 * ux}`} fill="#0D0D1A" stroke={color} strokeWidth={1.5} /><polyline points={`${x2 - s * ux + s * 0.4 * uy},${y2 - s * uy - s * 0.4 * ux} ${x2},${y2} ${x2 - s * ux - s * 0.4 * uy},${y2 - s * uy + s * 0.4 * ux}`} fill="none" stroke={color} strokeWidth={1.5} /></>)}
            {label && <text x={midX + 4} y={midY - 6} fill="#8888AA" fontSize={10}>{label}</text>}
        </g>
    );
}

export function DiagramHeranca() {
    return (
        <svg width="100%" viewBox="0 0 620 360" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={310} y={22} textAnchor="middle" fill="#555" fontSize={10}>Diagrama de Classes — Herança</text>
            <UMLClass x={210} y={36} name="Animal" abstract stereotype="abstract" attrs={["- nome: String", "# idade: int"]} methods={["+ getNome(): String", "+ {abstract} fazerSom()", "+ respirar(): void"]} color="#6C63FF" />
            <UMLArrow x1={310} y1={182} x2={110} y2={255} type="inherit" color="#6C63FF" />
            <UMLArrow x1={310} y1={182} x2={310} y2={255} type="inherit" color="#6C63FF" />
            <UMLArrow x1={310} y1={182} x2={510} y2={255} type="inherit" color="#6C63FF" />
            <UMLClass x={10} y={258} name="Cachorro" attrs={["- raca: String"]} methods={["+ fazerSom(): void", "+ buscarBola(): void"]} color="#059669" />
            <UMLClass x={210} y={258} name="Gato" attrs={["- ehDomestico: bool"]} methods={["+ fazerSom(): void", "+ ronronar(): void"]} color="#DC6803" />
            <UMLClass x={410} y={258} name="Passaro" attrs={["- envergadura: double"]} methods={["+ fazerSom(): void", "+ voar(): void"]} color="#9333EA" />
            <text x={50} y={245} fill="#059669" fontSize={9}>«extends»</text>
            <text x={255} y={245} fill="#DC6803" fontSize={9}>«extends»</text>
            <text x={450} y={245} fill="#9333EA" fontSize={9}>«extends»</text>
        </svg>
    );
}

export function DiagramRelacionamentos() {
    return (
        <svg width="100%" viewBox="0 0 680 380" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={340} y={20} textAnchor="middle" fill="#555" fontSize={10}>Tipos de Relacionamento UML</text>
            <UMLClass x={20} y={38} name="Pedido" attrs={["- numero: int", "- data: Date"]} methods={["+ calcularTotal()"]} color="#DC2626" />
            <UMLClass x={270} y={38} name="ItemPedido" attrs={["- produto: String", "- qtd: int"]} methods={["+ getSubtotal()"]} color="#DC2626" />
            <UMLArrow x1={220} y1={95} x2={270} y2={95} type="compose" color="#DC2626" label="1..*" />
            <text x={120} y={195} textAnchor="middle" fill="#DC2626" fontSize={10} fontWeight="bold">◆ Composição</text>
            <text x={120} y={208} textAnchor="middle" fill="#555" fontSize={9}>(parte só existe com o todo)</text>
            <UMLClass x={20} y={230} name="Departamento" attrs={["- nome: String"]} methods={["+ addProfessor()"]} color="#FBBF24" />
            <UMLClass x={270} y={230} name="Professor" attrs={["- nome: String"]} methods={["+ lecionar()"]} color="#FBBF24" />
            <UMLArrow x1={220} y1={290} x2={270} y2={290} type="aggregate" color="#FBBF24" label="0..*" />
            <text x={120} y={358} textAnchor="middle" fill="#FBBF24" fontSize={10} fontWeight="bold">◇ Agregação</text>
            <text x={120} y={371} textAnchor="middle" fill="#555" fontSize={9}>(parte existe independente)</text>
            <UMLClass x={460} y={38} name="Pagavel" stereotype="interface" attrs={[]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#34D399" />
            <UMLClass x={460} y={224} name="CartaoCredito" attrs={["- numero: String"]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#34D399" />
            <UMLArrow x1={560} y1={222} x2={560} y2={158} type="realize" color="#34D399" />
            <text x={560} y={200} textAnchor="middle" fill="#34D399" fontSize={9}>«implements»</text>
        </svg>
    );
}

export function DiagramEncapsulamento() {
    return (
        <svg width="100%" viewBox="0 0 400 310" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={200} y={20} textAnchor="middle" fill="#555" fontSize={10}>Diagrama — ContaBancaria (Encapsulamento)</text>
            <UMLClass x={100} y={34} name="ContaBancaria" attrs={["- titular: String", "- saldo: double", "- ativa: boolean"]} methods={["+ ContaBancaria(titular)", "+ depositar(v: double): bool", "+ sacar(v: double): bool", "+ getSaldo(): double", "+ toString(): String"]} color="#9333EA" />
            <rect x={20} y={252} width={360} height={48} rx={5} fill="#0D0D1A" stroke="#1E1E35" />
            <text x={30} y={270} fill="#F87171" fontSize={10} fontFamily="monospace">- private</text>
            <text x={30} y={288} fill="#555" fontSize={9}>(só a classe)</text>
            <text x={155} y={270} fill="#A8D8E8" fontSize={10} fontFamily="monospace"># protected</text>
            <text x={155} y={288} fill="#555" fontSize={9}>(classe+filhas)</text>
            <text x={290} y={270} fill="#A8E8A8" fontSize={10} fontFamily="monospace">+ public</text>
            <text x={290} y={288} fill="#555" fontSize={9}>(todos)</text>
        </svg>
    );
}

export function DiagramCasosDeUso() {
    const Actor = ({ x, y, label }) => (
        <g>
            <circle cx={x} cy={y - 18} r={9} fill="none" stroke="#6C63FF" strokeWidth={1.5} />
            <line x1={x} y1={y - 9} x2={x} y2={y + 14} stroke="#6C63FF" strokeWidth={1.5} />
            <line x1={x - 13} y1={y} x2={x + 13} y2={y} stroke="#6C63FF" strokeWidth={1.5} />
            <line x1={x} y1={y + 14} x2={x - 11} y2={y + 28} stroke="#6C63FF" strokeWidth={1.5} />
            <line x1={x} y1={y + 14} x2={x + 11} y2={y + 28} stroke="#6C63FF" strokeWidth={1.5} />
            <text x={x} y={y + 42} textAnchor="middle" fill="#9CA3AF" fontSize={10}>{label}</text>
        </g>
    );
    const UC = ({ x, y, w, h, label }) => (
        <g>
            <ellipse cx={x} cy={y} rx={w} ry={h} fill="#1A1A2E" stroke="#6C63FF" strokeWidth={1.5} />
            <text x={x} y={y + 4} textAnchor="middle" fill="#E8E8F0" fontSize={10}>{label}</text>
        </g>
    );
    return (
        <svg width="100%" viewBox="0 0 620 340" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={310} y={18} textAnchor="middle" fill="#555" fontSize={10}>Diagrama de Casos de Uso — Sistema Bancário</text>
            <rect x={120} y={30} width={380} height={278} rx={8} fill="none" stroke="#2A2A4A" strokeWidth={1.5} strokeDasharray="6,3" />
            <text x={310} y={48} textAnchor="middle" fill="#444" fontSize={10}>«Sistema Bancário»</text>
            <UC x={310} y={88} w={82} h={20} label="Fazer Login" />
            <UC x={220} y={150} w={72} h={20} label="Ver Saldo" />
            <UC x={400} y={150} w={72} h={20} label="Transferir" />
            <UC x={220} y={230} w={72} h={20} label="Sacar" />
            <UC x={400} y={230} w={82} h={20} label="Pagar Boleto" />
            <UC x={310} y={285} w={88} h={18} label="Autenticar 2FA" />
            <Actor x={50} y={155} label="Cliente" />
            <Actor x={570} y={155} label="Sist. Externo" />
            <line x1={72} y1={140} x2={228} y2={88} stroke="#6C63FF44" strokeWidth={1} />
            <line x1={72} y1={148} x2={148} y2={150} stroke="#6C63FF44" strokeWidth={1} />
            <line x1={72} y1={155} x2={148} y2={230} stroke="#6C63FF44" strokeWidth={1} />
            <line x1={72} y1={158} x2={318} y2={150} stroke="#6C63FF44" strokeWidth={1} />
            <line x1={72} y1={162} x2={318} y2={230} stroke="#6C63FF44" strokeWidth={1} />
            <line x1={548} y1={150} x2={482} y2={150} stroke="#9CA3AF44" strokeWidth={1} />
            <line x1={310} y1={108} x2={310} y2={267} stroke="#34D39966" strokeWidth={1} strokeDasharray="4,3" />
            <text x={318} y={195} fill="#34D399" fontSize={8}>«include»</text>
            <line x1={400} y1={170} x2={400} y2={210} stroke="#FBBF2466" strokeWidth={1} strokeDasharray="4,3" />
            <text x={408} y={195} fill="#FBBF24" fontSize={8}>«extend»</text>
            <line x1={130} y1={322} x2={160} y2={322} stroke="#34D399" strokeWidth={1} strokeDasharray="4,3" />
            <text x={166} y={326} fill="#34D399" fontSize={9}>«include» (obrigatório)</text>
            <line x1={330} y1={322} x2={360} y2={322} stroke="#FBBF24" strokeWidth={1} strokeDasharray="4,3" />
            <text x={366} y={326} fill="#FBBF24" fontSize={9}>«extend» (opcional)</text>
        </svg>
    );
}

export function DiagramSequencia() {
    const LL = (x, label, color) => (<g>
        <rect x={x - 48} y={28} width={96} height={26} rx={4} fill={color + "30"} stroke={color} strokeWidth={1.5} />
        <text x={x} y={46} textAnchor="middle" fill="#E8E8F0" fontSize={10} fontWeight="bold">{label}</text>
        <line x1={x} y1={54} x2={x} y2={340} stroke={color + "33"} strokeWidth={1} strokeDasharray="4,3" />
    </g>);
    const Msg = (x1, x2, y, label, ret = false) => {
        const d = x2 > x1 ? 1 : -1;
        return (<g>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke={ret ? "#666" : "#A78BFA"} strokeWidth={1.5} strokeDasharray={ret ? "4,2" : "none"} />
            <polyline points={`${x2 - d * 7},${y - 4} ${x2},${y} ${x2 - d * 7},${y + 4}`} fill="none" stroke={ret ? "#666" : "#A78BFA"} strokeWidth={1.5} />
            <text x={(x1 + x2) / 2} y={y - 5} textAnchor="middle" fill={ret ? "#666" : "#ddd"} fontSize={9}>{label}</text>
        </g>);
    };
    const Act = (x, y1, y2, color) => <rect x={x - 5} y={y1} width={10} height={y2 - y1} rx={2} fill={color + "55"} stroke={color} strokeWidth={1} />;
    return (
        <svg width="100%" viewBox="0 0 620 360" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={310} y={16} textAnchor="middle" fill="#555" fontSize={10}>Diagrama de Sequência — Login + Compra</text>
            {LL(80, "Cliente", "#6C63FF")}{LL(230, ":Sistema", "#059669")}{LL(390, ":Banco", "#DC6803")}{LL(540, ":Email", "#9333EA")}
            {Act(80, 68, 175, "#6C63FF")}{Act(230, 78, 170, "#059669")}{Act(390, 100, 140, "#DC6803")}
            {Msg(80, 230, 78, "login(usr, pwd)")}{Msg(230, 390, 100, "validarCredenciais()")}{Msg(390, 230, 130, "ok ✓", true)}{Msg(230, 80, 155, "logado ✓", true)}
            {Act(80, 195, 320, "#6C63FF")}{Act(230, 205, 310, "#059669")}{Act(390, 225, 270, "#DC6803")}{Act(540, 280, 310, "#9333EA")}
            {Msg(80, 230, 205, "comprar(item)")}{Msg(230, 390, 225, "debitar(valor)")}{Msg(390, 230, 255, "confirmação", true)}{Msg(230, 540, 285, "notificar()")}{Msg(230, 80, 305, "pedido confirmado", true)}
        </svg>
    );
}

export function DiagramEstados() {
    const St = (x, y, w, h, label, color, sub) => (<g>
        <rect x={x} y={y} width={w} height={h} rx={14} fill={color + "20"} stroke={color} strokeWidth={1.5} />
        <text x={x + w / 2} y={y + (sub ? 16 : h / 2 + 4)} textAnchor="middle" fill="#E8E8F0" fontSize={11} fontWeight="bold">{label}</text>
        {sub && <><line x1={x} y1={y + 24} x2={x + w} y2={y + 24} stroke={color + "44"} /><text x={x + w / 2} y={y + 38} textAnchor="middle" fill="#888" fontSize={9}>{sub}</text></>}
    </g>);
    const Tr = (x1, y1, x2, y2, label) => {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
        const ux = dx / len, uy = dy / len;
        return (<g>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8888AA" strokeWidth={1.5} />
            <polyline points={`${x2 - 7 * ux + 4 * uy},${y2 - 7 * uy - 4 * ux} ${x2},${y2} ${x2 - 7 * ux - 4 * uy},${y2 - 7 * uy + 4 * ux}`} fill="none" stroke="#8888AA" strokeWidth={1.5} />
            <text x={mx} y={my - 6} textAnchor="middle" fill="#A78BFA" fontSize={9}>{label}</text>
        </g>);
    };
    return (
        <svg width="100%" viewBox="0 0 560 220" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={280} y={16} textAnchor="middle" fill="#555" fontSize={10}>Diagrama de Máquina de Estados — Conta Bancária</text>
            <circle cx={30} cy={80} r={8} fill="#E8E8F0" />
            {Tr(38, 80, 80, 80, "criar()")}{St(82, 55, 120, 50, "Disponível", "#34D399", "do / atualiza()")}
            {Tr(202, 80, 260, 80, "emprestar()")}{St(262, 55, 120, 50, "Emprestada", "#FBBF24", "do / atualiza()")}
            {Tr(310, 105, 160, 145, "liberar()")}{St(82, 155, 120, 40, "Encerrada", "#DC2626")}
            {Tr(155, 105, 142, 155, "encerrar()")}
            <circle cx={450} cy={80} r={10} fill="none" stroke="#E8E8F0" strokeWidth={2} />
            <circle cx={450} cy={80} r={6} fill="#E8E8F0" />
            {Tr(382, 80, 440, 80, "devolver()")}
        </svg>
    );
}

export function DiagramSOLID() {
    return (
        <svg width="100%" viewBox="0 0 520 300" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={260} y={18} textAnchor="middle" fill="#555" fontSize={10}>OCP — Extensão sem modificação</text>
            <UMLClass x={160} y={30} name="Pagamento" stereotype="interface" attrs={[]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#6C63FF" />
            <UMLClass x={10} y={190} name="CartaoService" attrs={[]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#059669" />
            <UMLClass x={220} y={190} name="BoletoService" attrs={[]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#DC6803" />
            <UMLClass x={420} y={190} name="PixService" attrs={[]} methods={["+ processar(): bool", "+ cancelar(): bool"]} color="#9333EA" />
            <UMLArrow x1={110} y1={188} x2={260} y2={130} type="realize" color="#059669" />
            <UMLArrow x1={320} y1={188} x2={280} y2={130} type="realize" color="#DC6803" />
            <UMLArrow x1={520} y1={188} x2={300} y2={130} type="realize" color="#9333EA" />
            <text x={260} y={290} textAnchor="middle" fill="#4B5563" fontSize={10}>Novo pagamento = nova classe. Código existente NÃO muda.</text>
        </svg>
    );
}

export function DiagramAtividade() {
    const Node = (x, y, w, h, label, color) => (<g>
        <rect x={x} y={y} width={w} height={h} rx={10} fill={color + "22"} stroke={color} strokeWidth={1.5} />
        <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fill="#E8E8F0" fontSize={10}>{label}</text>
    </g>);
    return (
        <svg width="100%" viewBox="0 0 400 340" style={{ background: "#080812", borderRadius: 10, border: "1px solid #1E1E35" }}>
            <text x={200} y={16} textAnchor="middle" fill="#555" fontSize={10}>Diagrama de Atividades — Processo de Pedido</text>
            <circle cx={200} cy={35} r={8} fill="#E8E8F0" />
            <line x1={200} y1={43} x2={200} y2={55} stroke="#888" strokeWidth={1.5} />
            {Node(130, 55, 140, 30, "Receber Pedido", "#6C63FF")}
            <line x1={200} y1={85} x2={200} y2={100} stroke="#888" strokeWidth={1.5} />
            <polygon points="200,100 215,115 200,130 185,115" fill="#FBBF2422" stroke="#FBBF24" strokeWidth={1.5} />
            <text x={200} y={119} textAnchor="middle" fill="#FBBF24" fontSize={8}>estoque?</text>
            <line x1={185} y1={115} x2={80} y2={115} stroke="#888" strokeWidth={1.5} />
            <line x1={80} y1={115} x2={80} y2={155} stroke="#888" strokeWidth={1.5} />
            {Node(15, 155, 130, 30, "Notificar Falta", "#DC2626")}
            <line x1={215} y1={115} x2={320} y2={115} stroke="#888" strokeWidth={1.5} />
            <line x1={320} y1={115} x2={320} y2={155} stroke="#888" strokeWidth={1.5} />
            {Node(255, 155, 130, 30, "Processar Pgto", "#059669")}
            <line x1={320} y1={185} x2={320} y2={210} stroke="#888" strokeWidth={1.5} />
            {Node(255, 210, 130, 30, "Entregar Pedido", "#9333EA")}
            <line x1={80} y1={185} x2={80} y2={270} stroke="#888" strokeWidth={1.5} />
            <line x1={320} y1={240} x2={320} y2={270} stroke="#888" strokeWidth={1.5} />
            <line x1={80} y1={270} x2={320} y2={270} stroke="#888" strokeWidth={1.5} />
            <line x1={200} y1={270} x2={200} y2={290} stroke="#888" strokeWidth={1.5} />
            <circle cx={200} cy={300} r={10} fill="none" stroke="#E8E8F0" strokeWidth={2} />
            <circle cx={200} cy={300} r={6} fill="#E8E8F0" />
            <text x={165} y={112} fill="#DC2626" fontSize={8}>[não]</text>
            <text x={222} y={112} fill="#059669" fontSize={8}>[sim]</text>
        </svg>
    );
}

// Map diagram IDs to components
export const DIAGRAMS_MAP = {
    m4: DiagramEncapsulamento,
    m5: DiagramHeranca,
    m7: DiagramRelacionamentos,
    m8_uc: DiagramCasosDeUso,
    m8_seq: DiagramSequencia,
    m8_est: DiagramEstados,
    m8_ativ: DiagramAtividade,
    m10: DiagramSOLID,
};
