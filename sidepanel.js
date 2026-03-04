// Configurações do seu cofre (Supabase)
const SUPABASE_URL = 'https://fbxksmsmjrpqcmmrrfr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Anl5ZmNYVqkb9vug_2-tcw_g9slkYqk';

async function buscarClientes() {
    const listaElemento = document.getElementById('lista-clientes');
    const taxaElemento = document.getElementById('taxa-pos');

    try {
        console.log("Iniciando busca de clientes...");
        
        // O nosso "portador" indo buscar os dados
        const resposta = await fetch(`${SUPABASE_URL}/rest/v1/clientes?select=*`, {
            method: 'GET',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const clientes = await resposta.json();
        
        // Limpar a lista antes de mostrar os dados novos
        listaElemento.innerHTML = '';

        // Correção aqui: O símbolo |

| deve estar colado!
        if (!clientes |

| clientes.length === 0) {
            listaElemento.innerHTML = '<p>Nenhum cliente encontrado no banco.</p>';
            taxaElemento.innerText = '0%';
            return;
        }

        let totalComprou = 0;

        clientes.forEach(cliente => {
            const valorPedido = parseFloat(cliente.ultimo_pedido_valor) |

| 0;
            const estaPositivado = valorPedido > 0;
            if (estaPositivado) totalComprou++;

            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <strong>${cliente.nome}</strong>
                <p>Último Pedido: R$ ${valorPedido.toFixed(2)}</p>
                <div class="badge" style="background: ${estaPositivado? '#25D366' : '#ff4757'}">
                    ${estaPositivado? 'Positivado' : 'Negativado'}
                </div>
            `;
            listaElemento.appendChild(card);
        });

        // Cálculo da Taxa de Positivação
        const taxa = (totalComprou / clientes.length) * 100;
        taxaElemento.innerText = `${taxa.toFixed(1)}%`;

    } catch (erro) {
        console.error("Erro detalhado:", erro);
        listaElemento.innerHTML = '<p>Erro de conexão. Verifique o console.</p>';
    }
}

// Chamar a função assim que o painel abrir
buscarClientes();