const lista_receitas = [];
let proximoId = 1;

class ReceitaMemoria {
    async cria(titulo, ingredientes, modoPreparo, tempoPreparo) {
        const receita = {
            id: proximoId++,
            titulo: titulo,
            ingredientes: ingredientes,
            modoPreparo: modoPreparo,
            tempoPreparo: tempoPreparo
        };
        lista_receitas.push(receita);
        return receita;
    }

    async lista() {
        return lista_receitas;
    }

    async consulta(id) {
        return lista_receitas.find(r => r.id == id);
    }

    async atualiza(id, titulo, ingredientes, modoPreparo, tempoPreparo) {
        const receita = await this.consulta(id);
        if (receita) {
            receita.titulo = titulo;
            receita.ingredientes = ingredientes;
            receita.modoPreparo = modoPreparo;
            receita.tempoPreparo = tempoPreparo;
        }
        return receita;
    }

    async deleta(id) {
        const index = lista_receitas.findIndex(r => r.id == id);
        if (index !== -1) {
            lista_receitas.splice(index, 1);
            return true;
        }
        return false;
    }

    async pesquisa(termo) {
        if (!termo) {
            return [];
        }
        const termoLower = termo.toLowerCase();
        return lista_receitas.filter(r =>
            r.titulo.toLowerCase().includes(termoLower)
        );
    }
}

var receitas = new ReceitaMemoria();
module.exports = receitas;
